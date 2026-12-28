import "server-only"
import { unstable_cache } from "next/cache"
import { db, withTenant } from "@/infrastructure/db"
import { tenants, type TenantSettings } from "@/db/schema/tenants"
import { tenantDomains } from "@/db/schema/domains"
import { users } from "@/db/schema/users"
import { orders } from "@/db/schema/orders"
import { customers } from "@/db/schema/customers"
import { products } from "@/db/schema/products"
import { eq, and, gte, lte, asc, desc, count, sql } from "drizzle-orm"
import {
  computeAverageOrderValue,
  summarizePaidAggregates,
  toIsoTimestamp,
  type TimestampValue,
} from "./metrics"
import {
  getPeriodBounds,
  parseDashboardRange,
  type DashboardRange,
} from "./date-range"
import { alignChartSeries, type ChartPoint } from "./chart"

export { calculateGrowth, computeAverageOrderValue, getGreeting } from "./metrics"
export { parseDashboardRange, rangeChangeLabel, type DashboardRange } from "./date-range"
export type { ChartPoint } from "./chart"

export interface DashboardData {
  tenant: { name: string; currency: string | null; slug: string } | null
  userName: string | null
  range: DashboardRange
  currentRevenue: number
  previousRevenue: number
  currentOrderCount: number
  previousOrderCount: number
  currentPaidOrders: number
  previousPaidOrders: number
  avgOrderValue: number
  previousAvgOrderValue: number
  todayRevenue: number
  todayOrders: number
  recentOrders: Array<{ id: string; orderNumber: string; total: string; status: string; paymentStatus: string | null; metadata: unknown; customerName: string | null; customerEmail: string | null; createdAt: TimestampValue }>
  totalCustomers: number
  newCustomers: number
  previousCustomers: number
  lowStockProducts: Array<{ id: string; name: string; quantity: number | null; price: string; images: unknown }>
  lowStockCount: number
  totalProducts: number
  chartData: ChartPoint[]
  hasPayments: boolean
  hasDomain: boolean
  hasStorefront: boolean
}

const paidRevenueSql = sql<number>`coalesce(sum(${orders.total}::numeric) filter (where ${orders.paymentStatus} = 'paid'), 0)::float`
const paidOrdersSql = sql<number>`count(*) filter (where ${orders.paymentStatus} = 'paid')::int`
const totalOrdersSql = sql<number>`count(*)::int`
// Live orders.created_at is timestamptz (scripts/supabase/004-orders.sql).
// Cast keeps Kathmandu buckets correct if a timestamp-without-tz column is read in a UTC session.
const nptDaySql = sql<string>`to_char((${orders.createdAt}::timestamptz AT TIME ZONE 'Asia/Kathmandu'), 'YYYY-MM-DD')`

async function loadDashboardData(
  userId: string,
  tenantId: string,
  range: DashboardRange,
  customFrom: string,
  customTo: string,
): Promise<DashboardData> {
    const bounds = getPeriodBounds(range, customFrom || undefined, customTo || undefined)

    const [tenantRow, userRow, [{ value: domainCount }]] = await Promise.all([
      db.select({ name: tenants.name, currency: tenants.currency, slug: tenants.slug, settings: tenants.settings, logoUrl: tenants.logoUrl, description: tenants.description })
        .from(tenants).where(eq(tenants.id, tenantId)).limit(1).then(r => r[0] ?? null),
      db.select({ fullName: users.fullName })
        .from(users).where(eq(users.id, userId)).limit(1).then(r => r[0] ?? null),
      db.select({ value: count() })
        .from(tenantDomains).where(eq(tenantDomains.tenantId, tenantId)),
    ])

    const data = await withTenant(tenantId, async (tx) => {
      const tenantOrders = eq(orders.tenantId, tenantId)
      const tenantCustomers = eq(customers.tenantId, tenantId)
      const tenantProducts = eq(products.tenantId, tenantId)
      const todayBounds = getPeriodBounds("today")

      const [
        [currentAgg],
        [previousAgg],
        [todayAgg],
        recentOrders,
        [{ value: totalCustomers }],
        [{ value: newCustomers }],
        [{ value: previousCustomers }],
        lowStockProducts,
        [{ value: lowStockCount }],
        [{ value: totalProducts }],
        currentSeries,
        previousSeries,
      ] = await Promise.all([
        tx.select({
          revenue: paidRevenueSql,
          paidOrders: paidOrdersSql,
          totalOrders: totalOrdersSql,
        }).from(orders).where(and(tenantOrders, gte(orders.createdAt, bounds.from), lte(orders.createdAt, bounds.to))),

        tx.select({
          revenue: paidRevenueSql,
          paidOrders: paidOrdersSql,
          totalOrders: totalOrdersSql,
        }).from(orders).where(and(tenantOrders, gte(orders.createdAt, bounds.previousFrom), lte(orders.createdAt, bounds.previousTo))),

        tx.select({
          revenue: paidRevenueSql,
          paidOrders: paidOrdersSql,
          totalOrders: totalOrdersSql,
        }).from(orders).where(and(tenantOrders, gte(orders.createdAt, todayBounds.from), lte(orders.createdAt, todayBounds.to))),

        tx.select({
          id: orders.id, orderNumber: orders.orderNumber, total: orders.total,
          status: orders.status, paymentStatus: orders.paymentStatus, metadata: orders.metadata,
          customerName: orders.customerName, customerEmail: orders.customerEmail, createdAt: orders.createdAt,
        }).from(orders).where(tenantOrders).orderBy(desc(orders.createdAt)).limit(8),

        tx.select({ value: count() }).from(customers).where(tenantCustomers),
        tx.select({ value: count() }).from(customers).where(and(
          tenantCustomers,
          gte(customers.createdAt, bounds.from),
          lte(customers.createdAt, bounds.to),
        )),
        tx.select({ value: count() }).from(customers).where(and(
          tenantCustomers,
          gte(customers.createdAt, bounds.previousFrom),
          lte(customers.createdAt, bounds.previousTo),
        )),

        tx.select({
          id: products.id, name: products.name, quantity: products.quantity,
          price: products.price, images: products.images,
        }).from(products).where(and(
          tenantProducts,
          eq(products.status, "active"),
          lte(products.quantity, 10),
        )).orderBy(asc(products.quantity)).limit(10),

        tx.select({ value: count() }).from(products).where(and(
          tenantProducts,
          eq(products.status, "active"),
          lte(products.quantity, 10),
        )),

        tx.select({ value: count() }).from(products).where(tenantProducts),

        tx.select({
          day: nptDaySql,
          revenue: paidRevenueSql,
          orders: paidOrdersSql,
        }).from(orders).where(and(
          tenantOrders,
          gte(orders.createdAt, bounds.from),
          lte(orders.createdAt, bounds.to),
        )).groupBy(nptDaySql),

        tx.select({
          day: nptDaySql,
          revenue: paidRevenueSql,
          orders: paidOrdersSql,
        }).from(orders).where(and(
          tenantOrders,
          gte(orders.createdAt, bounds.previousFrom),
          lte(orders.createdAt, bounds.previousTo),
        )).groupBy(nptDaySql),
      ])

      const current = summarizePaidAggregates(currentAgg ?? {})
      const previous = summarizePaidAggregates(previousAgg ?? {})
      const today = summarizePaidAggregates(todayAgg ?? {})

      return {
        currentRevenue: current.revenue,
        previousRevenue: previous.revenue,
        currentOrderCount: current.totalOrders,
        previousOrderCount: previous.totalOrders,
        currentPaidOrders: current.paidOrders,
        previousPaidOrders: previous.paidOrders,
        avgOrderValue: computeAverageOrderValue(current.revenue, current.paidOrders),
        previousAvgOrderValue: computeAverageOrderValue(previous.revenue, previous.paidOrders),
        todayRevenue: today.revenue,
        todayOrders: today.totalOrders,
        recentOrders: recentOrders.map((order) => ({
          ...order,
          createdAt: toIsoTimestamp(order.createdAt),
        })),
        totalCustomers,
        newCustomers,
        previousCustomers,
        lowStockProducts,
        lowStockCount,
        totalProducts,
        chartData: alignChartSeries(bounds.from, bounds.to, bounds.previousFrom, bounds.previousTo, currentSeries, previousSeries),
      }
    })

    const ps = (tenantRow?.settings as TenantSettings | null)?.payments
    const hasPayments = !!(ps?.cashOnDelivery || ps?.bankTransfer || ps?.esewa || ps?.khalti)

    return {
      tenant: tenantRow,
      userName: userRow?.fullName ?? null,
      range,
      hasPayments,
      hasDomain: domainCount > 0,
      hasStorefront: !!(tenantRow?.logoUrl || tenantRow?.description),
      ...data,
    }
}

export async function fetchDashboardData(
  userId: string,
  tenantId: string,
  range: DashboardRange = "30d",
  customFrom?: string,
  customTo?: string,
): Promise<DashboardData> {
  const from = customFrom ?? ""
  const to = customTo ?? ""
  return unstable_cache(
    () => loadDashboardData(userId, tenantId, range, from, to),
    ["dashboard-data", tenantId, range, from, to],
    { revalidate: 60, tags: [`dashboard:${tenantId}`] },
  )()
}

export { alignChartSeries } from "./chart"

export function resolveDashboardRange(range?: string | null): DashboardRange {
  return parseDashboardRange(range)
}
