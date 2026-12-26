import { readFileSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

const routeSource = readFileSync(
  path.resolve(__dirname, "../app/api/dashboard/stats/route.ts"),
  "utf8",
)
const queriesSource = readFileSync(
  path.resolve(__dirname, "../app/dashboard/_data/queries.ts"),
  "utf8",
)
const seedSource = readFileSync(
  path.resolve(__dirname, "../../scripts/seed-kathmandu-craft.ts"),
  "utf8",
)

describe("dashboard stats route", () => {
  it("does not fabricate previous revenue, conversion, or profit", () => {
    expect(routeSource).not.toContain("0.93")
    expect(routeSource).not.toContain("6.88")
    expect(routeSource).not.toContain("revenue * 0.3")
    expect(routeSource).not.toContain("orderStats.revenue * 0.3")
  })

  it("scopes revenue to paid orders and tenant id", () => {
    expect(routeSource).toContain("paymentStatus} = 'paid'")
    expect(routeSource).toContain("eq(orders.tenantId, tenantId)")
    expect(routeSource).toContain("eq(products.tenantId, tenantId)")
    expect(routeSource).toContain("eq(orderItems.tenantId, tenantId)")
    expect(routeSource).toContain("previousRevenue")
  })

  it("never uses a shared cache and maps auth failures to 401/403", () => {
    expect(routeSource).toContain("private, no-store")
    expect(routeSource).not.toContain("s-maxage")
    expect(routeSource).toContain("401")
    expect(routeSource).toContain("403")
    expect(routeSource).toContain("Unauthorized")
    expect(routeSource).toContain("Forbidden")
    expect(routeSource).not.toContain("authorizedAction")
    expect(routeSource).not.toContain("requireUser")
  })
})

describe("dashboard SQL aggregate queries", () => {
  it("uses SQL sum/count filters instead of loading order rows for KPIs", () => {
    expect(queriesSource).toContain("sum(${orders.total}::numeric) filter (where ${orders.paymentStatus} = 'paid')")
    expect(queriesSource).toContain("count(*) filter (where ${orders.paymentStatus} = 'paid')")
    expect(queriesSource).toContain("eq(orders.tenantId, tenantId)")
    expect(queriesSource).toContain("eq(customers.tenantId, tenantId)")
    expect(queriesSource).toContain("eq(products.tenantId, tenantId)")
    expect(queriesSource).not.toContain("currentMonthOrders")
  })

  it("keys unstable_cache by tenant and date range with tenant-scoped tags", () => {
    expect(queriesSource).toContain('["dashboard-data", tenantId, range, from, to]')
    expect(queriesSource).toContain("`dashboard:${tenantId}`")
    expect(queriesSource).not.toContain('tags: ["dashboard"]')
    expect(queriesSource).not.toContain('["dashboard-data"]')
  })

  it("aggregates paid revenue from orders.total and buckets days in Asia/Kathmandu", () => {
    expect(queriesSource).toContain("sum(${orders.total}::numeric) filter (where ${orders.paymentStatus} = 'paid')")
    expect(queriesSource).toContain("Asia/Kathmandu")
    expect(queriesSource).not.toContain("orderTransactions")
    expect(queriesSource).not.toContain("order_transactions")
  })
})

describe("kathmandu craft seed constraints", () => {
  it("uses live payment statuses, metadata payment methods, and skips unmigrated tables", () => {
    expect(seedSource).toContain('paymentMethod: method')
    expect(seedSource).toContain('"pending" | "paid" | "refunded"')
    expect(seedSource).toContain("Asia/Kathmandu")
    expect(seedSource).not.toContain("cod_collections")
    expect(seedSource).not.toContain("orderTransactions")
    expect(seedSource).not.toContain('paymentStatus: "cancelled"')
  })
})
