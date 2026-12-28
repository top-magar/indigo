import { describe, expect, it } from "vitest"
import {
  calculateGrowth,
  computeAverageOrderValue,
  getGreeting,
  isLimitedAnalyticsPlan,
  mapDashboardRecentOrder,
  summarizePaidAggregates,
  toIsoTimestamp,
} from "@/app/dashboard/_data/metrics"
import {
  formatLocalYmd,
  getPeriodBounds,
  parseDashboardRange,
  parseLocalYmd,
  rangeChangeLabel,
} from "@/app/dashboard/_data/date-range"
import { parseDashboardStatsParams } from "@/app/api/dashboard/stats/params"
import { alignChartSeries } from "@/app/dashboard/_data/chart"
import { buildDashboardStats } from "@/app/api/dashboard/stats/compute"

describe("average order value", () => {
  it("divides paid revenue by paid orders only", () => {
    expect(computeAverageOrderValue(9000, 3)).toBe(3000)
  })

  it("returns 0 when there are no paid orders", () => {
    expect(computeAverageOrderValue(0, 0)).toBe(0)
    expect(computeAverageOrderValue(1200, 0)).toBe(0)
  })

  it("does not use unpaid order counts", () => {
    const paidRevenue = 5000
    const paidOrders = 2
    const allOrders = 5
    expect(computeAverageOrderValue(paidRevenue, paidOrders)).toBe(2500)
    expect(computeAverageOrderValue(paidRevenue, allOrders)).not.toBe(2500)
  })
})

describe("paid SQL aggregate mapping", () => {
  it("normalizes numeric strings from Postgres aggregates", () => {
    expect(summarizePaidAggregates({
      revenue: "128450.50",
      paidOrders: "4",
      totalOrders: "7",
    })).toEqual({
      revenue: 128450.5,
      paidOrders: 4,
      totalOrders: 7,
    })
  })

  it("treats missing aggregate rows as zeros", () => {
    expect(summarizePaidAggregates({})).toEqual({
      revenue: 0,
      paidOrders: 0,
      totalOrders: 0,
    })
  })
})

describe("dashboard date ranges", () => {
  it("defaults unknown ranges to 30d", () => {
    expect(parseDashboardRange("nope")).toBe("30d")
    expect(parseDashboardRange("month")).toBe("month")
  })

  it("compares each period against the previous window of equal length", () => {
    const now = new Date("2026-12-26T10:00:00.000Z")
    const bounds = getPeriodBounds("7d", undefined, undefined, now)
    const duration = bounds.to.getTime() - bounds.from.getTime()
    const previousDuration = bounds.previousTo.getTime() - bounds.previousFrom.getTime()
    expect(Math.abs(duration - previousDuration)).toBeLessThan(5)
    expect(bounds.previousTo.getTime()).toBe(bounds.from.getTime() - 1)
  })

  it("cuts today at Asia/Kathmandu midnight, not UTC midnight", () => {
    // 20:30 UTC on Dec 26 is 02:15 NPT on Dec 27.
    const now = new Date("2026-12-26T20:30:00.000Z")
    const bounds = getPeriodBounds("today", undefined, undefined, now)
    expect(bounds.from.toISOString()).toBe("2026-12-26T18:15:00.000Z")
    expect(bounds.to.toISOString()).toBe("2026-12-27T18:14:59.999Z")
  })

  it("labels comparison copy from the selected range", () => {
    expect(rangeChangeLabel("today")).toBe("vs yesterday")
    expect(rangeChangeLabel("month")).toBe("vs previous period")
  })

  it("formats picker dates from the local calendar day", () => {
    const localMidnight = new Date(2026, 11, 20, 0, 0, 0)
    expect(formatLocalYmd(localMidnight)).toBe("2026-12-20")
    expect(parseLocalYmd("2026-12-20")?.getDate()).toBe(20)
  })

  it("keeps custom YYYY-MM-DD bounds on the Kathmandu calendar day", () => {
    const bounds = getPeriodBounds("custom", "2026-12-20", "2026-12-20")
    expect(bounds.from.toISOString()).toBe("2026-12-19T18:15:00.000Z")
    expect(bounds.to.toISOString()).toBe("2026-12-20T18:14:59.999Z")
  })
})

describe("dashboard stats query params", () => {
  it("defaults a missing range to 30d and resolves the Kathmandu window", () => {
    const parsed = parseDashboardStatsParams(new URLSearchParams())
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    expect(parsed.range).toBe("30d")
    expect(parsed.bounds.range).toBe("30d")
  })

  it("accepts custom YYYY-MM-DD dates and rejects invalid params", () => {
    const custom = parseDashboardStatsParams(new URLSearchParams("range=custom&from=2026-12-20&to=2026-12-21"))
    expect(custom.ok).toBe(true)
    if (custom.ok) {
      expect(custom.bounds.from.toISOString()).toBe("2026-12-19T18:15:00.000Z")
    }

    expect(parseDashboardStatsParams(new URLSearchParams("range=year"))).toEqual({
      ok: false,
      error: "Invalid range",
    })
    expect(parseDashboardStatsParams(new URLSearchParams("range=custom&from=20-12-2026"))).toEqual({
      ok: false,
      error: "Invalid from date",
    })
  })
})

describe("chart series alignment", () => {
  it("fills missing days with zeros and overlays the previous period", () => {
    const from = new Date("2026-11-30T18:15:00.000Z")
    const to = new Date("2026-12-03T18:14:59.999Z")
    const previousFrom = new Date("2026-11-27T18:15:00.000Z")
    const previousTo = new Date("2026-11-30T18:14:59.999Z")
    const points = alignChartSeries(
      from,
      to,
      previousFrom,
      previousTo,
      [{ day: "2026-12-02", revenue: 1500, orders: 2 }],
      [{ day: "2026-11-29", revenue: 800, orders: 1 }],
    )
    expect(points).toHaveLength(3)
    expect(points[1]).toMatchObject({ current: 1500, currentOrders: 2, previous: 800, previousOrders: 1 })
    expect(points[0].current).toBe(0)
  })
})

describe("greeting timezone", () => {
  it("uses Asia/Kathmandu instead of UTC hour", () => {
    // 20:30 UTC is 02:15 next day in Kathmandu → morning, not evening.
    const utcEvening = new Date("2026-12-26T20:30:00.000Z")
    expect(getGreeting(utcEvening, "UTC")).toBe("Good evening")
    expect(getGreeting(utcEvening, "Asia/Kathmandu")).toBe("Good morning")
  })
})

describe("plan gating", () => {
  it("treats free and trial plans as limited analytics", () => {
    expect(isLimitedAnalyticsPlan("Free")).toBe(true)
    expect(isLimitedAnalyticsPlan("Pro Trial")).toBe(true)
    expect(isLimitedAnalyticsPlan("Growth")).toBe(false)
  })
})

describe("growth helper", () => {
  it("returns null when previous is zero and current is positive", () => {
    expect(calculateGrowth(10, 0)).toBeNull()
  })

  it("returns 0 when both periods are empty", () => {
    expect(calculateGrowth(0, 0)).toBe(0)
  })
})

describe("dashboard stats payload", () => {
  it("returns real previous-period revenue and paid AOV", () => {
    const stats = buildDashboardStats({
      totalOrders: 10,
      pendingOrders: 2,
      paidOrders: 6,
      totalRevenue: 18000,
      previousRevenue: 12000,
      previousOrders: 8,
      previousPaidOrders: 4,
      totalProducts: 12,
      lowStockProducts: [{ id: "1" }],
      lowStockCount: 14,
      recentOrders: [],
      conversionRate: null,
      profit: 4200,
      range: "30d",
      from: "2026-11-27T18:15:00.000Z",
      to: "2026-12-27T18:14:59.999Z",
      previousFrom: "2026-10-28T18:15:00.000Z",
      previousTo: "2026-11-27T18:14:59.999Z",
    })

    expect(stats.previousRevenue).toBe(12000)
    expect(stats.previousRevenue).not.toBe(18000 * 0.93)
    expect(stats.avgOrderValue).toBe(3000)
    expect(stats.conversionRate).toBeNull()
    expect(stats.profit).toBe(4200)
    expect(stats.lowStockCount).toBe(14)
    expect(stats.range).toBe("30d")
  })

  it("returns null profit and conversion when source data is missing", () => {
    const stats = buildDashboardStats({
      totalOrders: 0,
      pendingOrders: 0,
      paidOrders: 0,
      totalRevenue: 0,
      previousRevenue: 0,
      previousOrders: 0,
      previousPaidOrders: 0,
      totalProducts: 0,
      lowStockProducts: [],
      lowStockCount: 0,
      recentOrders: [],
      conversionRate: null,
      profit: null,
      range: "7d",
      from: "2026-12-20T18:15:00.000Z",
      to: "2026-12-27T18:14:59.999Z",
      previousFrom: "2026-12-13T18:15:00.000Z",
      previousTo: "2026-12-20T18:14:59.999Z",
    })
    expect(stats.conversionRate).toBeNull()
    expect(stats.profit).toBeNull()
    expect(stats.avgOrderValue).toBe(0)
  })
})

describe("dashboard timestamp serialization", () => {
  it("maps recent orders when unstable_cache returns createdAt as a string", () => {
    const cachedCreatedAt = "2026-12-20T04:30:00.000Z"
    expect(toIsoTimestamp(cachedCreatedAt)).toBe(cachedCreatedAt)
    expect(toIsoTimestamp(new Date(cachedCreatedAt))).toBe(cachedCreatedAt)
    expect(toIsoTimestamp(null)).toBe("")

    const mapped = mapDashboardRecentOrder({
      id: "ord_1",
      orderNumber: "KC-SEED-0001",
      total: "1850.00",
      status: "delivered",
      customerName: "Anita Shrestha",
      customerEmail: "anita.shrestha@example.np",
      createdAt: cachedCreatedAt,
    })

    expect(mapped.createdAt).toBe(cachedCreatedAt)
    expect(mapped.total).toBe(1850)
  })
})
