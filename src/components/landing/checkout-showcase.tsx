"use client";

import { useState } from "react";
import { Check, Lock, ShieldCheck } from "lucide-react";
import { cn } from "@/shared/utils";
import { PaymentLogo, type PaymentLogoId } from "./payment-logos";
import { ProductPhoto } from "./product-photo";

const methods: { id: PaymentLogoId; label: string }[] = [
  { id: "esewa", label: "eSewa" },
  { id: "khalti", label: "Khalti" },
  { id: "fonepay", label: "FonePay" },
  { id: "cod", label: "Cash on Delivery" },
  { id: "stripe", label: "Stripe" },
];

export function CheckoutShowcase() {
  const [method, setMethod] = useState<PaymentLogoId>("esewa");
  const active = methods.find((item) => item.id === method) ?? methods[0];

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
      <div className="il-reveal">
        <h2 className="il-heading">Checkout experience that builds trust.</h2>
        <span className="il-badge mt-4">NPR</span>
        <div className="mt-6 flex flex-col gap-2">
          {methods.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMethod(item.id)}
              className={cn(
                "flex min-h-12 items-center justify-between rounded-xl border px-3 py-2 text-left",
                method === item.id
                  ? "border-[var(--il-indigo)] bg-[var(--il-indigo-soft)]"
                  : "border-[var(--il-line)] bg-[var(--il-bg-elevated)]",
              )}
            >
              <PaymentLogo id={item.id} />
            </button>
          ))}
        </div>
      </div>

      <div className="il-reveal il-elevate rounded-xl border border-[var(--il-line)] bg-[var(--il-bg-elevated)] p-5">
        <div className="flex items-center gap-2 text-xs text-[var(--il-muted)]">
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--il-indigo)] text-white">1</span>
          Cart
          <span className="mx-1 h-px flex-1 bg-[var(--il-line)]" />
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-[var(--il-indigo-soft)] text-[var(--il-indigo)]">2</span>
          Shipping
          <span className="mx-1 h-px flex-1 bg-[var(--il-line)]" />
          <span className="inline-flex size-6 items-center justify-center rounded-full border border-[var(--il-line)]">3</span>
          Payment
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[var(--il-muted)]">Pay securely with {active.label}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">Rs. 4,950.00</p>
            <p className="text-xs text-[var(--il-muted)]">Total incl. VAT</p>
          </div>
          <PaymentLogo id={method} />
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl border border-[var(--il-line)] p-3">
          <ProductPhoto
            src="/images/landing/product-pashmina.jpg"
            alt="Indigo Pashmina Shawl"
            className="size-14"
            sizes="56px"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Indigo Pashmina Shawl</p>
            <p className="text-xs text-[var(--il-muted)]">Kathmandu Craft</p>
          </div>
          <p className="text-sm">Rs. 4,950</p>
        </div>

        <dl className="mt-4 flex flex-col gap-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt>Shipping (Inside Valley)</dt>
            <dd>Rs. 150</dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-[var(--il-line)] pt-2 font-medium">
            <dt>Total (NPR)</dt>
            <dd>Rs. 5,100</dd>
          </div>
        </dl>

        <button type="button" className="il-btn il-btn-indigo mt-5 w-full">
          {method === "cod" ? "Place order · pay Rs. 5,100 on delivery" : `Pay Rs. 5,100 with ${active.label}`}
        </button>

        <div className="mt-4 grid gap-2 text-xs text-[var(--il-muted)] sm:grid-cols-3">
          <p className="inline-flex items-center gap-1.5">
            <Lock className="size-3.5" />
            Secure payment gateway
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Check className="size-3.5" />
            Instant confirmation
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck className="size-3.5" />
            100% protected
          </p>
        </div>
      </div>
    </div>
  );
}
