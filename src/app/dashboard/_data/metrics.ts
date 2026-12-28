export const STORE_TIMEZONE = "Asia/Kathmandu"

export function calculateGrowth(current: number, previous: number): number | null {
  if (previous === 0) return current > 0 ? null : 0
  return Math.round(((current - previous) / previous) * 100)
}

/** Average order value uses paid revenue and paid orders only. */
export function computeAverageOrderValue(paidRevenue: number, paidOrderCount: number): number {
  if (paidOrderCount <= 0) return 0
  return paidRevenue / paidOrderCount
}

export function getZonedHour(date: Date, timeZone: string = STORE_TIMEZONE): number {
  const hour = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    hourCycle: "h23",
  }).format(date)
  return Number(hour)
}

export function getGreeting(date: Date = new Date(), timeZone: string = STORE_TIMEZONE): string {
  const hour = getZonedHour(date, timeZone)
  if (hour < 12) return "Good morning"
  if (hour < 17) return "Good afternoon"
  return "Good evening"
}

export function isLimitedAnalyticsPlan(planName: string | null | undefined): boolean {
  const name = (planName ?? "Free").trim().toLowerCase()
  return name === "free" || name === "trial" || name === "pro trial" || name.includes("trial")
}

export interface PaidOrderAggregates {
  revenue: number
  paidOrders: number
  totalOrders: number
}

export function summarizePaidAggregates(row: {
  revenue?: number | string | null
  paidOrders?: number | string | null
  totalOrders?: number | string | null
}): PaidOrderAggregates {
  return {
    revenue: Number(row.revenue ?? 0),
    paidOrders: Number(row.paidOrders ?? 0),
    totalOrders: Number(row.totalOrders ?? 0),
  }
}

export type TimestampValue = Date | string | null | undefined

/** Normalize DB timestamps after unstable_cache JSON serialization. */
export function toIsoTimestamp(value: TimestampValue): string {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "" : value.toISOString()
  }
  if (typeof value === "string" && value.length > 0) {
    const parsed = new Date(value)
    return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString()
  }
  return ""
}

export function extractOrderPaymentMethod(metadata: unknown): string | undefined {
  if (!metadata || typeof metadata !== "object") return undefined
  const value = (metadata as Record<string, unknown>).paymentMethod
  return typeof value === "string" && value.trim().length > 0 ? value.trim().toLowerCase() : undefined
}

export function canMarkOrderPaid(order: {
  status: string
  paymentStatus?: string | null
}): boolean {
  const status = order.status.toLowerCase()
  const paymentStatus = (order.paymentStatus ?? "pending").toLowerCase()
  if (paymentStatus === "paid") return false
  if (status === "cancelled" || status === "refunded") return false
  return true
}

export function mapDashboardRecentOrder(order: {
  id: string
  orderNumber: string
  total: string | number
  status: string
  paymentStatus?: string | null
  metadata?: unknown
  customerName: string | null
  customerEmail: string | null
  createdAt: TimestampValue
}) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    customerName: order.customerName ?? undefined,
    customerEmail: order.customerEmail ?? undefined,
    total: Number(order.total),
    status: order.status,
    paymentStatus: order.paymentStatus ?? "pending",
    paymentMethod: extractOrderPaymentMethod(order.metadata),
    createdAt: toIsoTimestamp(order.createdAt),
  }
}
