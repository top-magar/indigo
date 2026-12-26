"use client";

import { useMemo, useState } from "react";
import { cn } from "@/shared/utils";
import { PaymentLogo } from "./payment-logos";

const payments = [
  {
    id: "esewa",
    name: "eSewa",
    hint: "Wallet",
    action: "Pay with eSewa",
    note: "The customer confirms in eSewa, then the order is marked paid.",
  },
  {
    id: "khalti",
    name: "Khalti",
    hint: "Wallet",
    action: "Pay with Khalti",
    note: "Khalti opens with the NPR total already filled in.",
  },
  {
    id: "fonepay",
    name: "FonePay",
    hint: "QR / bank",
    action: "Show FonePay QR",
    note: "A FonePay QR is generated for the exact order amount.",
  },
  {
    id: "cod",
    name: "Cash on delivery",
    hint: "Pay at door",
    action: "Place COD order",
    note: "The order is confirmed now. Payment is collected on delivery.",
  },
  {
    id: "stripe",
    name: "Stripe",
    hint: "Cards",
    action: "Pay by card",
    note: "International cards settle through Stripe when the shop enables it.",
  },
] as const;

export function PaymentSwitcher() {
  const [method, setMethod] = useState<(typeof payments)[number]["id"]>("esewa");
  const active = payments.find((item) => item.id === method) ?? payments[0];

  return (
    <div className="il-product overflow-hidden">
      <div className="il-product-bar flex items-center justify-between border-b px-4 py-3 text-xs">
        <span className="font-mono tracking-[0.14em] uppercase">Checkout · NPR</span>
        <span className="il-product-muted">kathmanducraft.indigo.np</span>
      </div>
      <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="il-product-bar border-b p-4 lg:border-r lg:border-b-0">
          <p className="text-sm font-medium">Choose how the customer pays</p>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
            {payments.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setMethod(item.id)}
                className={cn(
                  "min-h-[4.5rem] border px-3 py-2 text-left",
                  method === item.id
                    ? "border-[var(--il-indigo)] bg-[var(--il-indigo-soft)]"
                    : "il-product-bar il-chip",
                )}
              >
                <span className="flex min-h-7 items-center">
                  <PaymentLogo id={item.id} />
                </span>
                <span className="il-product-muted mt-1 block text-[11px]">{item.hint}</span>
              </button>
            ))}
          </div>
          <p className="il-product-muted mt-4 text-sm leading-6">{active.note}</p>
        </div>
        <div className="p-4">
          <p className="il-product-muted font-mono text-[11px] tracking-[0.16em] uppercase">Order summary</p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <div className="flex justify-between gap-3">
              <span>Pashmina wrap</span>
              <span>Rs. 4,800</span>
            </div>
            <div className="flex justify-between gap-3">
              <span>Delivery · Lalitpur</span>
              <span>Rs. 150</span>
            </div>
            <div className="il-product-bar flex justify-between gap-3 border-t pt-3 font-medium">
              <span>Total</span>
              <span>Rs. 4,950</span>
            </div>
          </div>
          <div className="mt-5 flex min-h-8 items-center">
            <PaymentLogo id={active.id} />
          </div>
          <button type="button" className="il-btn il-btn-primary mt-3 w-full">
            {active.action}
          </button>
        </div>
      </div>
    </div>
  );
}

const editorSections = [
  {
    id: "hero",
    label: "Hero",
    title: "Handmade in the Kathmandu Valley",
    body: "Wool shawls, brass lamps, and paper goods — ready for wallets or cash on delivery.",
  },
  {
    id: "grid",
    label: "Product grid",
    title: "This week’s catalog",
    body: "Live prices and stock from the merchant dashboard, shown in rupees.",
  },
  {
    id: "story",
    label: "Maker story",
    title: "Woven in Patan, packed in Kathmandu",
    body: "A short story section customers can read before they add to cart.",
  },
] as const;

export function EditorStudio() {
  const [active, setActive] = useState<(typeof editorSections)[number]["id"]>("hero");
  const [viewport, setViewport] = useState<"desktop" | "phone">("desktop");
  const section = editorSections.find((item) => item.id === active) ?? editorSections[0];

  return (
    <div className="il-product overflow-hidden">
      <div className="il-product-bar flex items-center justify-between border-b px-4 py-3 text-xs">
        <span className="font-mono tracking-[0.14em] uppercase">Storefront editor</span>
        <div className="flex gap-2">
          {(["desktop", "phone"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setViewport(item)}
              className={cn("px-2 py-1 capitalize", viewport === item ? "bg-[var(--il-indigo-soft)]" : "il-product-muted")}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-[168px_1fr]">
        <aside className="il-product-bar border-b p-3 md:border-r md:border-b-0">
          <p className="il-product-muted mb-3 font-mono text-[10px] tracking-[0.16em] uppercase">Sections</p>
          <div className="flex flex-col gap-1">
            {editorSections.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={cn(
                  "px-3 py-2 text-left text-sm",
                  active === item.id ? "bg-[var(--il-indigo-soft)]" : "il-product-muted",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </aside>
        <div className="p-4">
          <div className={cn("mx-auto", viewport === "phone" ? "max-w-[280px]" : "max-w-none")}>
            <div className="il-product-muted mb-4 flex items-center justify-between text-xs">
              <span className="font-medium text-[var(--il-product-ink)]">Kathmandu Craft</span>
              <span>Shop · Cart · 2</span>
            </div>
            <div className="border border-[var(--il-indigo)] bg-[var(--il-indigo-soft)] p-5">
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase">Demo content</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight">{section.title}</h3>
              <p className="il-product-muted mt-2 text-sm leading-6">{section.body}</p>
            </div>
            <div className={cn("mt-3 grid gap-2", viewport === "phone" ? "grid-cols-2" : "grid-cols-3")}>
              {[
                ["Pashmina wrap", "Rs. 4,800"],
                ["Lokta journal", "Rs. 1,250"],
                ["Brass diya", "Rs. 2,100"],
              ].map(([name, price]) => (
                <div key={name} className="il-product-bar il-chip border p-2">
                  <div className="mb-2 h-12 bg-[var(--il-indigo-soft)]" />
                  <p className="truncate text-[11px]">{name}</p>
                  <p className="il-product-muted text-[11px]">{price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const catalog = [
  { id: "pashmina", name: "Pashmina wrap", stock: 18, price: "Rs. 4,800", status: "In stock" },
  { id: "journal", name: "Lokta journal", stock: 3, price: "Rs. 1,250", status: "Low stock" },
  { id: "diya", name: "Brass diya", stock: 11, price: "Rs. 2,100", status: "In stock" },
  { id: "tote", name: "Dhaka tote", stock: 9, price: "Rs. 1,650", status: "In stock" },
] as const;

const orders = [
  { id: "1042", customer: "Sita R.", total: "Rs. 4,950", method: "eSewa", state: "Paid" },
  { id: "1041", customer: "Anil K.", total: "Rs. 1,400", method: "COD", state: "Pack" },
  { id: "1040", customer: "Mina T.", total: "Rs. 3,250", method: "Khalti", state: "Paid" },
] as const;

export function CatalogBoard() {
  const [tab, setTab] = useState<"catalog" | "orders">("catalog");
  const [selected, setSelected] = useState<(typeof catalog)[number]["id"]>("journal");
  const product = useMemo(
    () => catalog.find((item) => item.id === selected) ?? catalog[0],
    [selected],
  );

  return (
    <div className="il-product overflow-hidden">
      <div className="il-product-bar flex items-center justify-between border-b px-4 py-3 text-xs">
        <div className="flex gap-3">
          <button type="button" onClick={() => setTab("catalog")} className={tab === "catalog" ? "font-medium" : "il-product-muted"}>
            Catalog
          </button>
          <button type="button" onClick={() => setTab("orders")} className={tab === "orders" ? "font-medium" : "il-product-muted"}>
            Orders
          </button>
        </div>
        <span className="il-product-muted">{tab === "catalog" ? "4 products" : "3 recent"}</span>
      </div>
      {tab === "catalog" ? (
        <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            {catalog.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                className={cn(
                  "il-product-bar grid w-full grid-cols-[1fr_auto] gap-3 border-b px-4 py-3 text-left last:border-b-0 sm:grid-cols-[1.4fr_1fr_auto]",
                  selected === item.id ? "bg-[var(--il-indigo-soft)]" : "",
                )}
              >
                <span className="text-sm">{item.name}</span>
                <span className="il-product-muted hidden text-xs sm:block">{item.status}</span>
                <span className="text-sm">{item.price}</span>
              </button>
            ))}
          </div>
          <div className="il-product-bar border-t p-4 lg:border-t-0 lg:border-l">
            <p className="il-product-muted font-mono text-[11px] tracking-[0.16em] uppercase">Selected product</p>
            <h3 className="mt-3 text-xl font-semibold">{product.name}</h3>
            <p className="il-product-muted mt-2 text-sm">{product.price}</p>
            <p className="mt-4 text-sm">{product.stock} units available</p>
            <div className="mt-3 h-1.5 bg-[var(--il-product-line)]">
              <div
                className={product.stock <= 3 ? "h-full bg-amber-500" : "h-full bg-emerald-600"}
                style={{ width: `${Math.min(product.stock * 5, 100)}%` }}
              />
            </div>
          </div>
        </div>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order.id} className="il-product-bar grid grid-cols-[auto_1fr_auto] gap-3 border-b px-4 py-3 text-sm last:border-b-0">
              <span className="font-mono text-xs">#{order.id}</span>
              <span>
                {order.customer} · {order.method}
              </span>
              <span>
                {order.total} · {order.state}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function StorefrontPreview({
  shop,
  city,
  headline,
  products,
}: {
  shop: string;
  city: string;
  headline: string;
  products: [string, string][];
}) {
  return (
    <div className="il-product flex h-full min-h-[280px] flex-col p-4">
      <div className="il-product-muted mb-4 flex items-center justify-between text-xs">
        <span className="font-medium text-[var(--il-product-ink)]">{shop}</span>
        <span>{city}</span>
      </div>
      <div className="border border-[var(--il-indigo)] bg-[var(--il-indigo-soft)] p-4">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase">Demo storefront</p>
        <p className="mt-2 text-lg font-semibold tracking-tight">{headline}</p>
      </div>
      <div className="mt-3 grid flex-1 grid-cols-2 gap-2">
        {products.map(([name, price]) => (
          <div key={name} className="il-product-bar il-chip border p-2">
            <div className="mb-2 h-10 bg-[var(--il-indigo-soft)]" />
            <p className="truncate text-[11px]">{name}</p>
            <p className="il-product-muted text-[11px]">{price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
