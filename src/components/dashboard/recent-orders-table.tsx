"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Loader2, ShoppingCart } from "lucide-react";
import { formatCurrency, cn } from "@/shared/utils";
import { toast } from "sonner";
import Link from "next/link";
import { markOrderAsPaid } from "@/app/dashboard/orders/actions";
import { canMarkOrderPaid } from "@/app/dashboard/_data/metrics";

export interface OrderData {
  id: string;
  orderNumber: string;
  customerName?: string;
  customerEmail?: string;
  total: number;
  status: string;
  paymentStatus?: string;
  paymentMethod?: string;
  createdAt: string;
}

interface RecentOrdersTableProps {
  orders: OrderData[];
  currency: string;
}

const statusClass: Record<string, string> = {
  delivered: "bg-success/10 text-success border-success/20",
  completed: "bg-success/10 text-success border-success/20",
  shipped: "bg-muted text-foreground border-border",
  processing: "bg-muted text-foreground border-border",
  confirmed: "bg-muted text-foreground border-border",
  pending: "bg-warning/10 text-warning border-warning/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
};

const paymentStatusClass: Record<string, string> = {
  paid: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  failed: "bg-destructive/10 text-destructive border-destructive/20",
  refunded: "bg-muted text-muted-foreground border-border",
};

export function RecentOrdersTable({ orders, currency }: RecentOrdersTableProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [markingId, setMarkingId] = useState<string | null>(null);
  const [paidOverrides, setPaidOverrides] = useState<Record<string, boolean>>({});

  function handleMarkPaid(order: OrderData) {
    setMarkingId(order.id);
    startTransition(async () => {
      try {
        const res = await markOrderAsPaid(order.id);
        if (!res.success) {
          toast.error(res.error || "Could not mark order as paid");
          return;
        }
        setPaidOverrides((prev) => ({ ...prev, [order.id]: true }));
        toast.success(`Marked ${order.orderNumber} as paid`);
        router.refresh();
      } catch {
        toast.error("Failed to mark order as paid");
      } finally {
        setMarkingId(null);
      }
    });
  }

  return (
    <Card className="rounded-xl border border-border bg-card py-0 ring-0">
      <CardHeader className="flex flex-row items-center justify-between px-4 py-4 space-y-0">
        <CardTitle className="text-sm font-medium">Recent orders</CardTitle>
        <Button variant="ghost" asChild className="text-xs rounded-lg">
          <Link href="/dashboard/orders">
            View all <ArrowRight className="size-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="px-0 pb-2">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <div className="size-10 rounded-xl bg-muted flex items-center justify-center mb-3">
              <ShoppingCart className="size-5 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">No orders yet</p>
            <p className="text-xs text-muted-foreground mt-1">Share the store or create a manual order to get the first sale moving</p>
            <Button variant="outline" asChild className="mt-4 rounded-lg">
              <Link href="/dashboard/orders/new">
                Create an order <ArrowRight className="size-3" />
              </Link>
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-y border-border text-xs text-muted-foreground">
                  <th className="px-4 py-2 text-left font-medium">Order</th>
                  <th className="px-4 py-2 text-left font-medium">Customer</th>
                  <th className="px-4 py-2 text-left font-medium hidden sm:table-cell">Date</th>
                  <th className="px-4 py-2 text-right font-medium">Total</th>
                  <th className="px-4 py-2 text-right font-medium">Payment</th>
                  <th className="px-4 py-2 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => {
                  const effectivePaymentStatus = paidOverrides[order.id]
                    ? "paid"
                    : (order.paymentStatus || "pending");
                  const showMarkPaid = canMarkOrderPaid({
                    status: order.status,
                    paymentStatus: effectivePaymentStatus,
                  });
                  const isBusy = isPending && markingId === order.id;

                  return (
                    <tr key={order.id} className="border-b border-border last:border-0 hover:bg-muted/40 transition-colors">
                      <td className="px-4 py-3">
                        <Link href={`/dashboard/orders/${order.id}`} className="font-medium hover:underline">
                          {order.orderNumber}
                        </Link>
                        {order.paymentMethod === "cod" && (
                          <span className="ml-1.5 inline-flex items-center rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                            COD
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground truncate max-w-[160px]">
                        {order.customerName || order.customerEmail || "Guest"}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell tabular-nums">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString("en-NP", { month: "short", day: "numeric" }) : "—"}
                      </td>
                      <td className="px-4 py-3 text-right font-medium tabular-nums">
                        {formatCurrency(order.total, currency)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center justify-end gap-2">
                          <Badge
                            variant="outline"
                            className={cn(
                              "rounded-full capitalize",
                              paymentStatusClass[effectivePaymentStatus.toLowerCase()] || ""
                            )}
                          >
                            {effectivePaymentStatus}
                          </Badge>
                          {showMarkPaid && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              disabled={isBusy}
                              onClick={() => handleMarkPaid(order)}
                              className="h-7 px-2 text-xs rounded-lg"
                            >
                              {isBusy ? (
                                <Loader2 className="size-3 animate-spin" />
                              ) : (
                                <CheckCircle2 className="size-3" />
                              )}
                              <span>Mark Paid</span>
                            </Button>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Badge variant="outline" className={cn("rounded-full capitalize", statusClass[order.status.toLowerCase()] || "")}>
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
