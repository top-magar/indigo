"use server";

import { z } from "zod";
import { createLogger } from "@/lib/logger";
const log = createLogger("actions:orders");

import { createClient } from "@/infrastructure/supabase/server";

const updateStatusSchema = z.object({
    orderId: z.string().min(1, "Order ID is required"),
    status: z.string().min(1, "Status is required"),
    note: z.string().optional().default(""),
});

const cancelOrderSchema = z.object({
    orderId: z.string().min(1, "Order ID is required"),
    reason: z.string().optional().default(""),
});
import { getAuthenticatedClient } from "@/lib/auth";
import { revalidatePath, revalidateTag } from "next/cache";
import { updateOrderStatusWorkflow, cancelOrderWorkflow } from "@/infrastructure/workflows/order";
import * as OrderService from "@/infrastructure/services/order";
import { auditLogger } from "@/infrastructure/services/audit-logger";

async function getAuthenticatedTenant() {
    const { user, supabase } = await getAuthenticatedClient();
    return { supabase, tenantId: user.tenantId, userId: user.id, userName: user.fullName };
}

/**
 * Update order status using workflow with validation
 * Validates status transitions and records history
 */
export async function updateOrderStatus(formData: FormData) {
    const raw = Object.fromEntries(formData.entries());
    const { orderId, status, note } = updateStatusSchema.parse(raw);

    const { supabase, tenantId, userId } = await getAuthenticatedTenant();

    // Fetch old status for audit log
    const { data: oldOrder } = await supabase
        .from("orders")
        .select("status, order_number")
        .eq("id", orderId)
        .eq("tenant_id", tenantId)
        .single();

    try {
        await updateOrderStatusWorkflow({
            tenantId,
            orderId,
            status: status as import("@/shared/types/status").OrderStatus,
            internalNotes: note || undefined,
        });

        // Audit log - non-blocking
        try {
            await auditLogger.logOrderStatusChange(tenantId, orderId, oldOrder?.status || "unknown", status, { userId });
        } catch (auditError) {
            log.error("Audit logging failed:", auditError);
        }

        revalidatePath(`/dashboard/orders`);
        revalidateTag(`dashboard:${tenantId}`, "seconds");
        revalidatePath(`/dashboard/orders/${orderId}`);
        return { success: true };
    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "Failed to update order status" };
    }
}

/**
 * Cancel order using workflow
 * Restores inventory and updates status
 */
export async function cancelOrder(formData: FormData) {
    const raw = Object.fromEntries(formData.entries());
    const { orderId, reason } = cancelOrderSchema.parse(raw);

    const { tenantId } = await getAuthenticatedTenant();

    try {
        await cancelOrderWorkflow({
            tenantId,
            orderId,
            reason: reason || undefined,
        });

        revalidatePath(`/dashboard/orders`);
        revalidateTag(`dashboard:${tenantId}`, "seconds");
        revalidatePath(`/dashboard/orders/${orderId}`);
    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "Failed to cancel order" };
    }
}

export async function updateOrderNotes(formData: FormData) {
    const orderId = formData.get("orderId") as string;
    const notes = formData.get("notes") as string;

    if (!orderId) {
        return { success: false, error: "Order ID is required" };
    }

    const { tenantId, userId, userName } = await getAuthenticatedTenant();

    try {
        // Use service to add note
        await OrderService.updateNotes(tenantId, orderId, notes);
        
        revalidatePath(`/dashboard/orders/${orderId}`);
        return { success: true };
    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "Failed to update order notes" };
    }
}

export async function exportOrders(filters: {
    status?: string;
    search?: string;
} = {}): Promise<{ success?: boolean; csv?: string; error?: string }> {
    try {
        const { user, supabase } = await getAuthenticatedClient();

        let query = supabase
            .from("orders")
            .select("id, order_number, customer_name, customer_email, total, status, payment_status, created_at")
            .eq("tenant_id", user.tenantId)
            .order("created_at", { ascending: false })
            .limit(5000);

        if (filters.status) query = query.eq("status", filters.status);
        if (filters.search) {
            const s = filters.search.replace(/[%_'"\\,().!|&:*]/g, '');
            if (s) query = query.or(
                `order_number.ilike.%${s}%,customer_name.ilike.%${s}%,customer_email.ilike.%${s}%`
            );
        }

        const { data: orders, error } = await query;
        if (error) return { success: false, error: error.message };

        const headers = ["Order #", "Customer", "Email", "Total", "Status", "Payment", "Date"];
        const rows = (orders || []).map(o => [
            o.order_number || o.id,
            o.customer_name || "",
            o.customer_email || "",
            Number(o.total).toFixed(2),
            o.status,
            o.payment_status,
            new Date(o.created_at).toISOString().split("T")[0],
        ]);

        const csv = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");
        return { csv };
    } catch (err) {
        log.error("Export orders error", err);
        return { success: false, error: err instanceof Error ? err.message : "Failed to export orders" };
    }
}

export async function updateOrderTags(orderId: string, tags: string[]) {
    const { tenantId } = await getAuthenticatedTenant();

    const supabase = await createClient();
    const { error } = await supabase
        .from("orders")
        .update({ metadata: { tags } })
        .eq("id", orderId)
        .eq("tenant_id", tenantId);

    if (error) return { success: false, error: error.message };
    revalidatePath(`/dashboard/orders/${orderId}`);
    return { success: true };
}

const markOrderPaidSchema = z.object({
    orderId: z.string().min(1, "Order ID is required"),
});

/**
 * Mark a pending order (e.g., Cash on Delivery) as paid.
 * Updates orders.paymentStatus = "paid", records paidAt in metadata,
 * marks any pending cod_collections row as collected with collectedAt,
 * logs a completed order_transactions record, and invalidates the
 * PR #14 NPT paid-revenue dashboard cache.
 */
export async function markOrderAsPaid(orderId: string): Promise<{
    success: boolean;
    error?: string;
    orderId?: string;
    paymentStatus?: "paid";
    paidAt?: string;
}> {
    const parsed = markOrderPaidSchema.safeParse({ orderId });
    if (!parsed.success) {
        return { success: false, error: "Order ID is required" };
    }

    const { tenantId, userId } = await getAuthenticatedTenant();
    const { db } = await import("@/infrastructure/db");
    const { orders, orderTransactions } = await import("@/db/schema/orders");
    const { codCollections } = await import("@/db/schema/cod");
    const { eq, and } = await import("drizzle-orm");

    const paidAt = new Date();
    const paidAtIso = paidAt.toISOString();

    try {
        const result = await db.transaction(async (tx) => {
            const [existing] = await tx
                .select({
                    id: orders.id,
                    status: orders.status,
                    paymentStatus: orders.paymentStatus,
                    total: orders.total,
                    currency: orders.currency,
                    metadata: orders.metadata,
                })
                .from(orders)
                .where(and(eq(orders.id, orderId), eq(orders.tenantId, tenantId)))
                .limit(1);

            if (!existing) {
                return { error: "Order not found" as const };
            }
            if (existing.paymentStatus === "paid") {
                return { error: "Order is already paid" as const };
            }
            if (existing.status === "cancelled" || existing.status === "refunded") {
                return { error: "Cannot mark a cancelled or refunded order as paid" as const };
            }

            const prevMeta = (existing.metadata && typeof existing.metadata === "object"
                ? existing.metadata
                : {}) as Record<string, unknown>;
            const paymentMethod = typeof prevMeta.paymentMethod === "string" && prevMeta.paymentMethod
                ? prevMeta.paymentMethod
                : "cod";

            await tx
                .update(orders)
                .set({
                    paymentStatus: "paid",
                    updatedAt: paidAt,
                    metadata: {
                        ...prevMeta,
                        paymentMethod,
                        paidAt: paidAtIso,
                        markedPaidBy: userId,
                    },
                })
                .where(and(eq(orders.id, orderId), eq(orders.tenantId, tenantId)));

            await tx
                .update(codCollections)
                .set({
                    status: "collected",
                    collectedAmount: String(existing.total),
                    collectedAt: paidAt,
                    updatedAt: paidAt,
                })
                .where(and(eq(codCollections.orderId, orderId), eq(codCollections.tenantId, tenantId)));

            await tx.insert(orderTransactions).values({
                tenantId,
                orderId,
                type: "charge",
                status: "success",
                amount: String(existing.total),
                currency: existing.currency || "NPR",
                paymentMethod,
                paymentGateway: paymentMethod,
                metadata: { paidAt: paidAtIso, markedPaidBy: userId },
            });

            return { ok: true as const };
        });

        if ("error" in result) {
            return { success: false, error: result.error };
        }

        revalidateTag(`dashboard:${tenantId}`, "seconds");
        revalidatePath("/dashboard");
        revalidatePath("/dashboard/orders");
        revalidatePath(`/dashboard/orders/${orderId}`);

        return {
            success: true,
            orderId,
            paymentStatus: "paid",
            paidAt: paidAtIso,
        };
    } catch (error) {
        log.error("Failed to mark order as paid:", error);
        return { success: false, error: "Failed to mark order as paid" };
    }
}
