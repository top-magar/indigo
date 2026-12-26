import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { createClient } from "@/infrastructure/supabase/server";
import { withTenant } from "@/infrastructure/db";
import { orders, orderItems, products } from "@/db/schema";
import { eq, desc, sql, and, lte, gte } from "drizzle-orm";
import { createLogger } from "@/lib/logger";
import { withRateLimit } from "@/infrastructure/middleware/rate-limit";
import { toIsoTimestamp } from "@/app/dashboard/_data/metrics";
import { buildDashboardStats } from "./compute";
import { parseDashboardStatsParams } from "./params";
const log = createLogger("api:dashboard-stats");

const NO_STORE_HEADERS = { "Cache-Control": "private, no-store" };

const paidRevenueSql = sql<number>`coalesce(sum(${orders.total}::numeric) filter (where ${orders.paymentStatus} = 'paid'), 0)::float`;
const paidOrdersSql = sql<number>`count(*) filter (where ${orders.paymentStatus} = 'paid')::int`;

function json(body: unknown, status = 200) {
    return NextResponse.json(body, { status, headers: NO_STORE_HEADERS });
}

function isNextRedirect(error: unknown): boolean {
    return typeof error === "object"
        && error !== null
        && "digest" in error
        && String((error as { digest?: unknown }).digest).startsWith("NEXT_REDIRECT");
}

export const GET = withRateLimit("dashboard", async function GET(request: Request) {
    try {
        const supabase = await createClient();
        const { data: { user: authUser } } = await supabase.auth.getUser();
        if (!authUser) {
            return json({ error: "Unauthorized" }, 401);
        }

        const user = await getUser();
        if (!user?.tenantId) {
            return json({ error: "Forbidden" }, 403);
        }

        const parsed = parseDashboardStatsParams(new URL(request.url).searchParams);
        if (!parsed.ok) {
            return json({ error: parsed.error }, 400);
        }

        const tenantId = user.tenantId;
        const { bounds, range } = parsed;
        const stats = await withTenant(tenantId, async (tx) => {
            const tenantOrders = eq(orders.tenantId, tenantId);
            const tenantProducts = eq(products.tenantId, tenantId);
            const lowStockFilter = and(tenantProducts, eq(products.status, "active"), lte(products.quantity, 10));

            const [orderStats, previousStats, productCount, lowStockItems, lowStockCountRow, recentOrders, profitRow] =
                await Promise.all([
                    tx
                        .select({
                            total: sql<number>`count(*)::int`,
                            pending: sql<number>`count(*) filter (where ${orders.status} = 'pending')::int`,
                            paidOrders: paidOrdersSql,
                            revenue: paidRevenueSql,
                        })
                        .from(orders)
                        .where(and(tenantOrders, gte(orders.createdAt, bounds.from), lte(orders.createdAt, bounds.to)))
                        .then(([r]) => r),

                    tx
                        .select({
                            total: sql<number>`count(*)::int`,
                            paidOrders: paidOrdersSql,
                            revenue: paidRevenueSql,
                        })
                        .from(orders)
                        .where(and(tenantOrders, gte(orders.createdAt, bounds.previousFrom), lte(orders.createdAt, bounds.previousTo)))
                        .then(([r]) => r),

                    tx
                        .select({ count: sql<number>`count(*)::int` })
                        .from(products)
                        .where(tenantProducts)
                        .then(([r]) => r.count),

                    tx
                        .select({
                            id: products.id,
                            name: products.name,
                            description: products.description,
                            stock: products.quantity,
                            price: products.price,
                        })
                        .from(products)
                        .where(lowStockFilter)
                        .limit(20),

                    tx
                        .select({ count: sql<number>`count(*)::int` })
                        .from(products)
                        .where(lowStockFilter)
                        .then(([r]) => r),

                    tx.select({
                        id: orders.id,
                        orderNumber: orders.orderNumber,
                        total: orders.total,
                        status: orders.status,
                        paymentStatus: orders.paymentStatus,
                        customerName: orders.customerName,
                        customerEmail: orders.customerEmail,
                        createdAt: orders.createdAt,
                    }).from(orders).where(tenantOrders).orderBy(desc(orders.createdAt)).limit(5),

                    tx
                        .select({
                            costedItems: sql<number>`count(*) filter (where ${products.costPrice} is not null)::int`,
                            profit: sql<number>`coalesce(sum((${orderItems.unitPrice}::numeric - ${products.costPrice}::numeric) * ${orderItems.quantity}) filter (where ${orders.paymentStatus} = 'paid' and ${products.costPrice} is not null), 0)::float`,
                        })
                        .from(orderItems)
                        .innerJoin(orders, and(eq(orderItems.orderId, orders.id), eq(orders.tenantId, tenantId)))
                        .leftJoin(products, and(eq(orderItems.productId, products.id), eq(products.tenantId, tenantId)))
                        .where(and(
                            eq(orderItems.tenantId, tenantId),
                            eq(orders.tenantId, tenantId),
                            gte(orders.createdAt, bounds.from),
                            lte(orders.createdAt, bounds.to),
                        ))
                        .then(([r]) => r),
                ]);

            const hasCostData = Number(profitRow?.costedItems ?? 0) > 0;

            return buildDashboardStats({
                totalOrders: Number(orderStats?.total ?? 0),
                pendingOrders: Number(orderStats?.pending ?? 0),
                paidOrders: Number(orderStats?.paidOrders ?? 0),
                totalRevenue: Number(orderStats?.revenue ?? 0),
                previousRevenue: Number(previousStats?.revenue ?? 0),
                previousOrders: Number(previousStats?.total ?? 0),
                previousPaidOrders: Number(previousStats?.paidOrders ?? 0),
                totalProducts: Number(productCount ?? 0),
                lowStockProducts: lowStockItems,
                lowStockCount: Number(lowStockCountRow?.count ?? 0),
                recentOrders: recentOrders.map((order) => ({
                    ...order,
                    createdAt: toIsoTimestamp(order.createdAt),
                })),
                conversionRate: null,
                profit: hasCostData ? Number(profitRow?.profit ?? 0) : null,
                range,
                from: bounds.from.toISOString(),
                to: bounds.to.toISOString(),
                previousFrom: bounds.previousFrom.toISOString(),
                previousTo: bounds.previousTo.toISOString(),
            });
        });

        return json(stats);
    } catch (error) {
        if (isNextRedirect(error)) {
            return json({ error: "Unauthorized" }, 401);
        }
        log.error("Dashboard stats error:", error);
        return json({ error: "Failed to fetch dashboard stats" }, 500);
    }
});
