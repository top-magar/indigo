import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  canMarkOrderPaid,
  computeAverageOrderValue,
  extractOrderPaymentMethod,
  mapDashboardRecentOrder,
  summarizePaidAggregates,
} from "@/app/dashboard/_data/metrics";

const mockRevalidatePath = vi.fn();
const mockRevalidateTag = vi.fn();
const mockGetAuthenticatedClient = vi.fn();

vi.mock("server-only", () => ({}));

vi.mock("next/cache", () => ({
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
}));

vi.mock("@/lib/auth", () => ({
  getAuthenticatedClient: (...args: unknown[]) => mockGetAuthenticatedClient(...args),
}));

// Drizzle DB transaction mock for markOrderAsPaid tests
let mockOrderRow: Record<string, unknown> | null = null;
const mockOrderUpdates: unknown[] = [];
const mockCodUpdates: unknown[] = [];
const mockTxInserts: unknown[] = [];

vi.mock("@/infrastructure/db", () => ({
  db: {
    transaction: async (fn: (tx: unknown) => Promise<unknown>) => {
      const tx = {
        select: () => ({
          from: () => ({
            where: () => ({
              limit: async () => (mockOrderRow ? [mockOrderRow] : []),
            }),
          }),
        }),
        update: (table: unknown) => ({
          set: (values: Record<string, unknown>) => ({
            where: async () => {
              if ("paymentStatus" in values) {
                mockOrderUpdates.push({ table, values });
              } else {
                mockCodUpdates.push({ table, values });
              }
            },
          }),
        }),
        insert: () => ({
          values: async (values: Record<string, unknown>) => {
            mockTxInserts.push(values);
          },
        }),
      };
      return fn(tx);
    },
  },
}));

describe("COD order mapping & eligibility helpers", () => {
  it("extracts paymentMethod from order metadata cleanly", () => {
    expect(extractOrderPaymentMethod({ paymentMethod: "cod" })).toBe("cod");
    expect(extractOrderPaymentMethod({ paymentMethod: " ESEWA " })).toBe("esewa");
    expect(extractOrderPaymentMethod(null)).toBeUndefined();
    expect(extractOrderPaymentMethod({})).toBeUndefined();
  });

  it("maps recent COD order with paymentStatus pending and paymentMethod cod", () => {
    const mapped = mapDashboardRecentOrder({
      id: "ord-1",
      orderNumber: "ORD-COD-101",
      total: "2500.00",
      status: "pending",
      paymentStatus: "pending",
      metadata: { paymentMethod: "cod" },
      customerName: "Sita Gurung",
      customerEmail: "sita@example.com",
      createdAt: "2026-12-28T03:00:00.000Z",
    });

    expect(mapped).toEqual({
      id: "ord-1",
      orderNumber: "ORD-COD-101",
      customerName: "Sita Gurung",
      customerEmail: "sita@example.com",
      total: 2500,
      status: "pending",
      paymentStatus: "pending",
      paymentMethod: "cod",
      createdAt: "2026-12-28T03:00:00.000Z",
    });
  });

  it("allows Mark Paid only for unpaid, non-cancelled/non-refunded orders", () => {
    expect(canMarkOrderPaid({ status: "pending", paymentStatus: "pending" })).toBe(true);
    expect(canMarkOrderPaid({ status: "delivered", paymentStatus: "pending" })).toBe(true);
    expect(canMarkOrderPaid({ status: "delivered", paymentStatus: "paid" })).toBe(false);
    expect(canMarkOrderPaid({ status: "cancelled", paymentStatus: "pending" })).toBe(false);
    expect(canMarkOrderPaid({ status: "refunded", paymentStatus: "pending" })).toBe(false);
  });

  it("reflects COD transition from pending to paid in PR #14 paid NPT aggregates", () => {
    // Before Mark Paid: 1 pending COD order of NPR 3,200 contributes 0 to paid revenue
    const before = summarizePaidAggregates({ revenue: 0, paidOrders: 0, totalOrders: 1 });
    expect(before.revenue).toBe(0);
    expect(before.paidOrders).toBe(0);
    expect(computeAverageOrderValue(before.revenue, before.paidOrders)).toBe(0);

    // After Mark Paid: order enters paid NPT aggregates
    const after = summarizePaidAggregates({ revenue: 3200, paidOrders: 1, totalOrders: 1 });
    expect(after.revenue).toBe(3200);
    expect(after.paidOrders).toBe(1);
    expect(computeAverageOrderValue(after.revenue, after.paidOrders)).toBe(3200);
  });
});

describe("markOrderAsPaid server action", () => {
  beforeEach(() => {
    mockOrderRow = null;
    mockOrderUpdates.length = 0;
    mockCodUpdates.length = 0;
    mockTxInserts.length = 0;
    mockRevalidatePath.mockReset();
    mockRevalidateTag.mockReset();
    mockGetAuthenticatedClient.mockReset();
    mockGetAuthenticatedClient.mockResolvedValue({
      user: { id: "user-1", tenantId: "tenant-np-1", fullName: "Top Magar" },
      supabase: {},
    });
  });

  it("rejects empty orderId", async () => {
    const { markOrderAsPaid } = await import("@/app/dashboard/orders/actions");
    const res = await markOrderAsPaid("");
    expect(res.success).toBe(false);
    expect(res.error).toMatch(/Order ID/i);
  });

  it("returns not found when order does not belong to tenant", async () => {
    mockOrderRow = null;
    const { markOrderAsPaid } = await import("@/app/dashboard/orders/actions");
    const res = await markOrderAsPaid("ord-other-tenant");
    expect(res.success).toBe(false);
    expect(res.error).toBe("Order not found");
  });

  it("rejects already-paid or cancelled orders", async () => {
    const { markOrderAsPaid } = await import("@/app/dashboard/orders/actions");

    mockOrderRow = { id: "ord-paid", status: "delivered", paymentStatus: "paid", total: "1500", currency: "NPR", metadata: { paymentMethod: "cod" } };
    const r1 = await markOrderAsPaid("ord-paid");
    expect(r1.success).toBe(false);
    expect(r1.error).toMatch(/already paid/i);

    mockOrderRow = { id: "ord-cancel", status: "cancelled", paymentStatus: "pending", total: "1500", currency: "NPR", metadata: { paymentMethod: "cod" } };
    const r2 = await markOrderAsPaid("ord-cancel");
    expect(r2.success).toBe(false);
    expect(r2.error).toMatch(/cancelled/i);
  });

  it("marks pending COD order as paid, records timestamps, updates cod_collections, logs transaction, and revalidates dashboard cache", async () => {
    mockOrderRow = {
      id: "ord-cod-1",
      status: "pending",
      paymentStatus: "pending",
      total: "4500.00",
      currency: "NPR",
      metadata: { paymentMethod: "cod" },
    };

    const { markOrderAsPaid } = await import("@/app/dashboard/orders/actions");
    const res = await markOrderAsPaid("ord-cod-1");

    expect(res.success).toBe(true);
    expect(res.paymentStatus).toBe("paid");
    expect(res.paidAt).toBeTruthy();

    expect(mockOrderUpdates).toHaveLength(1);
    const ordUpdate = (mockOrderUpdates[0] as { values: Record<string, unknown> }).values;
    expect(ordUpdate.paymentStatus).toBe("paid");
    expect((ordUpdate.metadata as Record<string, unknown>).paymentMethod).toBe("cod");
    expect((ordUpdate.metadata as Record<string, unknown>).paidAt).toBe(res.paidAt);

    expect(mockCodUpdates).toHaveLength(1);
    const codUpdate = (mockCodUpdates[0] as { values: Record<string, unknown> }).values;
    expect(codUpdate.status).toBe("collected");
    expect(codUpdate.collectedAmount).toBe("4500.00");
    expect(codUpdate.collectedAt).toBeInstanceOf(Date);

    expect(mockTxInserts).toHaveLength(1);
    const txInsert = mockTxInserts[0] as Record<string, unknown>;
    expect(txInsert.paymentMethod).toBe("cod");
    expect(txInsert.status).toBe("success");
    expect(txInsert.amount).toBe("4500.00");

    expect(mockRevalidateTag).toHaveBeenCalledWith("dashboard:tenant-np-1", "seconds");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard");
    expect(mockRevalidatePath).toHaveBeenCalledWith("/dashboard/orders");
  });
});
