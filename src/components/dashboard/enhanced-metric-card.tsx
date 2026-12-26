"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ArrowUp, ArrowDown } from "lucide-react";
import { formatCurrency } from "@/shared/utils";
import { cn } from "@/shared/utils";

export interface EnhancedMetricData {
  label: string;
  value: string | number;
  change?: number | null;
  changeLabel?: string;
  icon?: string;
  iconColor?: string;
  href?: string;
  sparklineData?: number[];
  period?: string;
  isCurrency?: boolean;
}

interface Props {
  metric: EnhancedMetricData;
  currency?: string;
}

export function EnhancedMetricCard({ metric, currency = "NPR" }: Props) {
  const { label, value, change, changeLabel, isCurrency = true } = metric;
  const formatted = isCurrency !== false
    ? formatCurrency(Number(value), currency)
    : Number(value).toLocaleString("en-NP");
  const isPositive = (change ?? 0) >= 0;

  return (
    <Card className="rounded-xl border border-border bg-card py-0 ring-0 transition-colors hover:border-foreground/20">
      <CardContent className="px-4 py-4 space-y-2">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="text-2xl font-semibold tracking-tight tabular-nums">{formatted}</p>
        {change !== undefined && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {change === null ? (
              <span className="inline-flex items-center rounded-full bg-muted px-1.5 py-0.5 font-medium text-muted-foreground">
                New
              </span>
            ) : (
              <span className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium tabular-nums",
                isPositive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
              )}>
                {isPositive ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />}
                {isPositive ? "+" : ""}{change.toFixed(1)}%
              </span>
            )}
            {changeLabel && <span className="text-muted-foreground">{changeLabel}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
