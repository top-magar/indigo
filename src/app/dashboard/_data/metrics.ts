export const STORE_TIMEZONE = "Asia/Kathmandu"

export function calculateGrowth(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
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
