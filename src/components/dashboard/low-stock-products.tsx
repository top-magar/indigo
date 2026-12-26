"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Package, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/shared/utils";
import Link from "next/link";
import Image from "next/image";

export interface LowStockProduct {
  id: string;
  name: string;
  quantity: number;
  price: number;
  images?: string[];
}

interface LowStockProductsProps {
  products: LowStockProduct[];
  currency: string;
  count?: number;
}

export function LowStockProducts({ products, currency, count }: LowStockProductsProps) {
  const lowStockCount = count ?? products.length;
  return (
    <Card className="rounded-xl border border-border bg-card py-0 ring-0">
      <CardHeader className="px-4 py-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="size-4 text-warning" />
          <CardTitle className="text-sm font-medium">Low stock</CardTitle>
          {lowStockCount > 0 && (
            <Badge variant="secondary" className="ml-auto rounded-full text-xs">
              {lowStockCount} {lowStockCount === 1 ? "item" : "items"}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-4 pt-0">
        {lowStockCount === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="size-9 rounded-lg bg-success/10 flex items-center justify-center mb-3">
              <Package className="size-5 text-success" />
            </div>
            <p className="text-sm font-medium">Inventory looks healthy</p>
            <p className="text-xs text-muted-foreground mt-1">
              Products at 10 units or fewer will show up here
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {products.slice(0, 5).map((product) => (
              <Link
                key={product.id}
                href={`/dashboard/products/${product.id}`}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-muted/50 transition-colors"
              >
                <div className="size-9 rounded-lg bg-muted overflow-hidden shrink-0 border border-border">
                  {product.images && product.images.length > 0 ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      width={48}
                      height={48}
                      className="object-cover size-full"
                    />
                  ) : (
                    <div className="size-full flex items-center justify-center">
                      <Package className="size-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground tabular-nums">
                    {formatCurrency(product.price, currency)}
                  </p>
                </div>
                <Badge variant="outline" className="rounded-full text-[10px] tabular-nums">
                  {product.quantity} left
                </Badge>
              </Link>
            ))}
            <Button variant="outline" className="w-full mt-2 rounded-lg" asChild>
              <Link href="/dashboard/inventory">
                Manage inventory
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
