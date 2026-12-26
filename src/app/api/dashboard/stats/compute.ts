import { computeAverageOrderValue } from "@/app/dashboard/_data/metrics"

export interface DashboardStatsInput {
  totalOrders: number
  pendingOrders: number
  paidOrders: number
  totalRevenue: number
  previousRevenue: number
  previousOrders: number
  previousPaidOrders: number
  totalProducts: number
  lowStockProducts: unknown[]
  recentOrders: unknown[]
  profit: number | null
  conversionRate: number | null
}

export interface DashboardStatsResponse {
  totalOrders: number
  pendingOrders: number
  paidOrders: number
  totalRevenue: number
  previousRevenue: number
  previousOrders: number
  avgOrderValue: number
  previousAvgOrderValue: number
  totalProducts: number
  lowStockProducts: unknown[]
  lowStockCount: number
  recentOrders: unknown[]
  productList: unknown[]
  conversionRate: number | null
  profit: number | null
}

export function buildDashboardStats(input: DashboardStatsInput): DashboardStatsResponse {
  return {
    totalOrders: input.totalOrders,
    pendingOrders: input.pendingOrders,
    paidOrders: input.paidOrders,
    totalRevenue: input.totalRevenue,
    previousRevenue: input.previousRevenue,
    previousOrders: input.previousOrders,
    avgOrderValue: computeAverageOrderValue(input.totalRevenue, input.paidOrders),
    previousAvgOrderValue: computeAverageOrderValue(input.previousRevenue, input.previousPaidOrders),
    totalProducts: input.totalProducts,
    lowStockProducts: input.lowStockProducts,
    lowStockCount: input.lowStockProducts.length,
    recentOrders: input.recentOrders,
    productList: input.lowStockProducts.slice(0, 5),
    conversionRate: input.conversionRate,
    profit: input.profit,
  }
}
