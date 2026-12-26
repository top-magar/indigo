"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, ShoppingCart, BarChart3, Boxes, Plus } from "lucide-react";
import Link from "next/link";

interface QuickActionsCardProps {
  storeSlug?: string;
}

const QUICK_ACTIONS = [
  {
    label: "Add product",
    href: "/dashboard/products/new",
    icon: Package,
    description: "Create a new product",
  },
  {
    label: "Create order",
    href: "/dashboard/orders/new",
    icon: ShoppingCart,
    description: "Manual order entry",
  },
  {
    label: "View analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
    description: "Sales insights",
  },
  {
    label: "Manage inventory",
    href: "/dashboard/inventory",
    icon: Boxes,
    description: "Stock management",
  },
];

export function QuickActionsCard({ storeSlug }: QuickActionsCardProps) {
  return (
    <Card className="rounded-xl border border-border bg-card py-0 ring-0">
      <CardHeader className="px-4 py-4">
        <CardTitle className="text-sm font-medium">Quick actions</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0 space-y-2">
        {QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.href} href={action.href} className="block">
              <Button
                variant="outline"
                className="w-full justify-start h-auto py-2.5 px-3 rounded-lg hover:bg-muted"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <Icon className="size-4 text-foreground" />
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-medium">{action.label}</p>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </Button>
            </Link>
          );
        })}

        {storeSlug && (
          <Link href={`/store/${storeSlug}`} target="_blank" className="block">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-2.5 px-3 rounded-lg border-dashed"
            >
              <div className="flex items-center gap-3 w-full">
                <div className="size-8 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                  <Plus className="size-4 text-success" />
                </div>
                <div className="text-left flex-1">
                  <p className="text-sm font-medium">View store</p>
                  <p className="text-xs text-muted-foreground">See the live storefront</p>
                </div>
              </div>
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
}
