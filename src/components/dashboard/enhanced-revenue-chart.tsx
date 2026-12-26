"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, TrendingDown } from "lucide-react";
import Link from "next/link";
import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart,
} from "recharts";
import { formatCurrency } from "@/shared/utils";
import { cn } from "@/shared/utils";

export interface ChartDataPoint {
  date: string;
  current: number;
  previous: number;
  currentOrders?: number;
  previousOrders?: number;
}

export interface EnhancedRevenueChartProps {
  data: ChartDataPoint[];
  currency: string;
  totalCurrent?: number;
  totalPrevious?: number;
  totalCurrentOrders?: number;
  totalPreviousOrders?: number;
}

function CustomTooltip({
  active,
  payload,
  label,
  currency,
  metric,
}: {
  active?: boolean;
  payload?: Array<{ color: string; name: string; value: number }>;
  label?: string;
  currency: string;
  metric: "revenue" | "orders";
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-border bg-popover p-3 text-xs text-popover-foreground">
      <p className="font-medium mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-muted-foreground">{entry.name === "current" ? "This period" : "Previous period"}</span>
          </div>
          <span className="font-semibold tabular-nums">
            {metric === "revenue" ? formatCurrency(entry.value, currency) : entry.value.toLocaleString("en-NP")}
          </span>
        </div>
      ))}
    </div>
  );
}

export function EnhancedRevenueChart({
  data,
  currency,
  totalCurrent,
  totalPrevious,
  totalCurrentOrders,
  totalPreviousOrders,
}: EnhancedRevenueChartProps) {
  const [metric, setMetric] = useState<"revenue" | "orders">("revenue");
  const currentTotal = metric === "revenue" ? totalCurrent : totalCurrentOrders;
  const previousTotal = metric === "revenue" ? totalPrevious : totalPreviousOrders;
  const hasGrowth = currentTotal !== undefined && previousTotal !== undefined;
  const growth = hasGrowth
    ? previousTotal === 0 ? (currentTotal! > 0 ? null : 0)
    : Math.round(((currentTotal! - previousTotal!) / previousTotal!) * 100)
    : 0;
  const isPositive = (growth ?? 0) >= 0;
  const empty = (totalCurrent ?? 0) === 0 && (totalPrevious ?? 0) === 0 && (totalCurrentOrders ?? 0) === 0;

  const chartData = data.map((point) => ({
    date: point.date,
    current: metric === "revenue" ? point.current : (point.currentOrders ?? 0),
    previous: metric === "revenue" ? point.previous : (point.previousOrders ?? 0),
  }));

  return (
    <Card className="h-full rounded-xl border border-border bg-card py-0 ring-0">
      <CardHeader className="px-4 pt-4 pb-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-sm font-medium">
              {metric === "revenue" ? "Revenue overview" : "Orders overview"}
            </CardTitle>
            {hasGrowth && (
              <div className="flex items-baseline gap-3 mt-2">
                <span className="text-lg font-semibold tabular-nums">
                  {metric === "revenue"
                    ? formatCurrency(currentTotal!, currency)
                    : currentTotal!.toLocaleString("en-NP")}
                </span>
                {growth === null ? (
                  <span className="inline-flex items-center rounded-full bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
                    New
                  </span>
                ) : (
                  <span className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-xs font-medium tabular-nums",
                    isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
                  )}>
                    {isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                    {Math.abs(growth)}%
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg border border-border p-0.5">
              <Button
                type="button"
                size="sm"
                variant={metric === "revenue" ? "secondary" : "ghost"}
                className="h-7 rounded-md px-2 text-xs"
                onClick={() => setMetric("revenue")}
              >
                Revenue
              </Button>
              <Button
                type="button"
                size="sm"
                variant={metric === "orders" ? "secondary" : "ghost"}
                className="h-7 rounded-md px-2 text-xs"
                onClick={() => setMetric("orders")}
              >
                Orders
              </Button>
            </div>
            <Button variant="ghost" asChild className="text-xs gap-1 rounded-lg">
              <Link href="/dashboard/analytics">Details <ArrowRight className="size-3" /></Link>
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4">
        <div className="h-[280px] w-full relative">
          {empty && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-lg bg-card/90">
              <TrendingUp className="size-8 text-muted-foreground/40 mb-2" />
              <p className="text-sm font-medium">No sales in this period</p>
              <p className="text-xs text-muted-foreground mt-1">Paid orders will draw the trend as soon as they arrive</p>
            </div>
          )}
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="rev-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--brand)" stopOpacity={0.22} />
                  <stop offset="100%" stopColor="var(--brand)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="date" fontSize={11} tickLine={false} axisLine={false} dy={8} tick={{ fill: "var(--muted-foreground)" }} />
              <YAxis
                fontSize={11}
                tickLine={false}
                axisLine={false}
                dx={-4}
                tick={{ fill: "var(--muted-foreground)" }}
                tickFormatter={(v: number) => metric === "revenue" && v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v.toString()}
              />
              <Tooltip content={<CustomTooltip currency={currency} metric={metric} />} />
              <Area type="monotone" dataKey="previous" stroke="var(--muted-foreground)" strokeWidth={1.5} strokeDasharray="4 4" fill="none" dot={false} />
              <Area
                type="monotone"
                dataKey="current"
                stroke="var(--brand)"
                strokeWidth={2}
                fill="url(#rev-fill)"
                dot={false}
                activeDot={{ r: 4, fill: "var(--brand)", stroke: "var(--background)", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
