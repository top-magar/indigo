import { Metadata } from "next"
import { redirect } from "next/navigation"
import { Suspense } from "react"
import { requireTenantUser } from "@/lib/auth"

import { HeroSection } from "@/components/dashboard/hero-section"
import { EnhancedMetricCard, type EnhancedMetricData } from "@/components/dashboard/enhanced-metric-card"
import { EnhancedRevenueChart } from "@/components/dashboard/enhanced-revenue-chart"
import { SetupChecklist } from "@/components/dashboard/setup-checklist"
import { RecentOrdersTable, type OrderData } from "@/components/dashboard/recent-orders-table"
import { LowStockProducts } from "@/components/dashboard/low-stock-products"
import { QuickActionsCard } from "@/components/dashboard/quick-actions-card"
import { StatCardGridSkeleton } from "@/components/dashboard/skeletons"
import { CopyButton } from "./_components/share-store"
import { DashboardDateRangeFilter } from "./_components/date-range-filter"

import {
  fetchDashboardData,
  calculateGrowth,
  getGreeting,
  parseDashboardRange,
  rangeChangeLabel,
} from "./_data/queries"

export const metadata: Metadata = {
  title: "Dashboard",
  description: "View your store analytics, orders, and performance metrics.",
}

interface DashboardPageProps {
  searchParams: Promise<{ range?: string; from?: string; to?: string }>
}

function productImageUrls(images: unknown): string[] {
  if (!Array.isArray(images)) return []
  return images.flatMap((image) => {
    if (typeof image === "string") return [image]
    if (image && typeof image === "object" && "url" in image && typeof image.url === "string") return [image.url]
    return []
  })
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const user = await requireTenantUser()
  const params = await searchParams
  const range = parseDashboardRange(params.range)
  const d = await fetchDashboardData(user.id, user.tenantId, range, params.from, params.to)
  if (!d.tenant) redirect("/login")

  const currency = d.tenant.currency || "NPR"
  const changeLabel = rangeChangeLabel(range)
  const isNewStore = d.totalProducts === 0
  const hasProducts = d.totalProducts > 0
  const setupComplete = hasProducts && d.hasPayments && d.hasStorefront && d.hasDomain
  const userName = d.userName?.split(" ")[0] || user.email?.split("@")[0] || "there"
  const fourthMetricIsCustomers = d.totalCustomers > 0 || d.currentOrderCount > 0

  const metrics: EnhancedMetricData[] = [
    { label: "Revenue", value: d.currentRevenue, change: calculateGrowth(d.currentRevenue, d.previousRevenue), changeLabel },
    { label: "Orders", value: d.currentOrderCount, change: calculateGrowth(d.currentOrderCount, d.previousOrderCount), changeLabel, isCurrency: false },
    { label: "Avg. order", value: d.avgOrderValue, change: calculateGrowth(d.avgOrderValue, d.previousAvgOrderValue), changeLabel },
    fourthMetricIsCustomers
      ? { label: "Customers", value: d.totalCustomers, change: calculateGrowth(d.newCustomers, d.previousCustomers), changeLabel: `+${d.newCustomers} this period`, isCurrency: false }
      : { label: "Products", value: d.totalProducts, changeLabel: "in catalog", isCurrency: false },
  ]

  const ordersData: OrderData[] = d.recentOrders.map((o) => ({
    id: o.id, orderNumber: o.orderNumber, customerName: o.customerName ?? undefined,
    customerEmail: o.customerEmail ?? undefined, total: Number(o.total), status: o.status, createdAt: o.createdAt?.toISOString() ?? "",
  }))

  const lowStock = d.lowStockProducts.map((product) => ({
    id: product.id,
    name: product.name,
    quantity: product.quantity ?? 0,
    price: Number(product.price),
    images: productImageUrls(product.images),
  }))

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <HeroSection
          userName={userName}
          todayRevenue={d.todayRevenue}
          todayOrders={d.todayOrders}
          currency={currency}
          greeting={getGreeting()}
          isNewStore={isNewStore}
        />
        <Suspense fallback={<div className="h-8 w-[160px] rounded-lg border bg-card" />}>
          <DashboardDateRangeFilter range={range} from={params.from} to={params.to} />
        </Suspense>
      </div>

      {hasProducts && d.tenant.slug && (() => {
        const storeUrl = `${process.env.NEXT_PUBLIC_APP_URL || "https://indigo.store"}/store/${d.tenant.slug}`
        return (
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">Share your store</p>
                <p className="text-xs text-muted-foreground truncate">{storeUrl}</p>
              </div>
              <div className="flex items-center gap-2">
                <CopyButton url={storeUrl} />
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`Check out my store: ${storeUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg border bg-background size-8 hover:bg-accent"
                  aria-label="Share store on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" className="size-3.5 fill-current"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                </a>
              </div>
            </div>
          </div>
        )
      })()}

      {!setupComplete && (
        <SetupChecklist
          storeName={d.tenant.name}
          hasProducts={hasProducts}
          hasPayments={d.hasPayments}
          hasStorefront={d.hasStorefront}
          hasDomain={d.hasDomain}
        />
      )}

      <Suspense fallback={<StatCardGridSkeleton count={4} />}>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {metrics.map((metric) => <EnhancedMetricCard key={metric.label} metric={metric} currency={currency} />)}
        </div>
      </Suspense>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-3">
        <div className="xl:col-span-2">
          <EnhancedRevenueChart
            data={d.chartData}
            currency={currency}
            totalCurrent={d.currentRevenue}
            totalPrevious={d.previousRevenue}
            totalCurrentOrders={d.currentOrderCount}
            totalPreviousOrders={d.previousOrderCount}
          />
        </div>
        <div className="space-y-3">
          <QuickActionsCard storeSlug={d.tenant.slug} />
          <LowStockProducts products={lowStock} currency={currency} />
        </div>
      </div>

      <RecentOrdersTable orders={ordersData} currency={currency} />
    </div>
  )
}
