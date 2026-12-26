"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Package, CreditCard, Globe, Palette, Check, ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/shared/utils";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const STEPS = [
  { id: "product", label: "Add your first product", description: "List something to sell — add photos, pricing, and inventory", href: "/dashboard/products/new", icon: Package },
  { id: "payments", label: "Set up payments", description: "Connect payment methods or enable cash on delivery", href: "/dashboard/settings/payments", icon: CreditCard },
  { id: "storefront", label: "Customize your store", description: "Add your brand colors, logo, and homepage layout", href: "/editor", icon: Palette },
  { id: "domain", label: "Add a custom domain", description: "Connect your own .com or .np domain", href: "/dashboard/settings/domains", icon: Globe },
] as const;

interface SetupChecklistProps {
  storeName: string;
  hasProducts: boolean;
  hasPayments: boolean;
  hasStorefront: boolean;
  hasDomain: boolean;
}

export function SetupChecklist({ storeName, hasProducts, hasPayments, hasStorefront, hasDomain }: SetupChecklistProps) {
  const completed = [hasProducts, hasPayments, hasStorefront, hasDomain];
  const completedCount = completed.filter(Boolean).length;
  const nextIdx = completed.findIndex(c => !c);
  const nextStep = nextIdx >= 0 ? STEPS[nextIdx] : null;
  const [open, setOpen] = useState(completedCount < STEPS.length);

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="rounded-xl border border-border bg-card">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="relative size-9 shrink-0">
          <svg className="size-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
            <circle cx="18" cy="18" r="15" fill="none" strokeWidth="2.5" className="stroke-muted" />
            <circle
              cx="18" cy="18" r="15" fill="none" strokeWidth="2.5"
              className="stroke-primary"
              strokeDasharray={`${(completedCount / STEPS.length) * 94.2} 94.2`}
              strokeLinecap="round"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-medium tabular-nums">
            {completedCount}/{STEPS.length}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-medium">Get {storeName} ready to sell</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {completedCount} of {STEPS.length} steps complete
          </p>
        </div>
        {nextStep && (
          <Button asChild size="sm" className="hidden sm:inline-flex rounded-lg">
            <Link href={nextStep.href}>
              {nextStep.label}
              <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        )}
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon" className="size-8 rounded-lg" aria-label={open ? "Collapse setup checklist" : "Expand setup checklist"}>
            <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent>
        <div className="border-t divide-y">
          {STEPS.map((step, i) => {
            const done = completed[i];
            return (
              <Link
                key={step.id}
                href={step.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/50",
                  done && "bg-muted/20"
                )}
              >
                <div className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full",
                  done ? "bg-foreground text-background" : "bg-muted"
                )}>
                  {done ? (
                    <Check className="size-3.5" />
                  ) : (
                    <step.icon className="size-3.5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-sm",
                    done ? "text-muted-foreground" : "font-medium"
                  )}>
                    {step.label}
                  </p>
                  {!done && (
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                  )}
                </div>
                <ArrowRight className="size-3.5 text-muted-foreground shrink-0" />
              </Link>
            );
          })}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
