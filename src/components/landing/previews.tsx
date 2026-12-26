"use client";

import { useMemo, useState } from "react";
import { cn } from "@/shared/utils";
import { kathmanduProducts } from "@/data/landing/products";
import { PaymentLogo } from "./payment-logos";
import { ProductPhoto } from "./product-photo";

const payments = [
  {
    id: "esewa",
    name: "eSewa",
    hint: "Wallet",
    action: "Confirm in eSewa",
    note: "The customer confirms the NPR total in eSewa, then the order is marked paid.",
  },
  {
    id: "khalti",
    name: "Khalti",
    hint: "Wallet",
    action: "Confirm in Khalti",
    note: "Khalti opens with Rs. 4,950 already filled in.",
  },
  {
    id: "fonepay",
    name: "FonePay",
    hint: "QR / bank",
    action: "I have paid",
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
    action: "Pay Rs. 4,950",
    note: "International cards settle through Stripe when the shop enables it.",
  },
] as const;

const qrCells = [
  1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1,
  1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1,
];

export function PaymentSwitcher() {
  const [method, setMethod] = useState<(typeof payments)[number]["id"]>("esewa");
  const [paid, setPaid] = useState(false);
  const active = payments.find((item) => item.id === method) ?? payments[0];

  return (
    <div className="il-product il-elevate overflow-hidden">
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
                onClick={() => {
                  setMethod(item.id);
                  setPaid(false);
                }}
                className={cn(
                  "min-h-[4.5rem] rounded-lg border px-3 py-2 text-left",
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
          {paid ? (
            <div className="il-receipt rounded-xl border border-[var(--il-product-line)] p-4">
              <span className="il-badge il-badge-paid">Paid</span>
              <p className="mt-3 text-lg font-semibold tracking-tight">Order #1042 confirmed</p>
              <p className="il-product-muted mt-1 text-sm">
                {active.id === "cod" ? "Collect Rs. 4,950 on delivery" : `${active.name} · Rs. 4,950`}
              </p>
              <div className="mt-4 flex items-center gap-3">
                <ProductPhoto
                  src="/images/landing/product-pashmina.jpg"
                  alt="Pashmina wrap"
                  className="size-14"
                  sizes="56px"
                />
                <div>
                  <p className="text-sm font-medium">Pashmina wrap</p>
                  <p className="il-product-muted text-xs">Delivery · Lalitpur</p>
                </div>
              </div>
              <button type="button" className="il-btn il-btn-ghost mt-4 w-full" onClick={() => setPaid(false)}>
                Start another checkout
              </button>
            </div>
          ) : (
            <>
              <p className="il-product-muted font-mono text-[11px] tracking-[0.16em] uppercase">Order summary</p>
              <div className="mt-4 flex items-center gap-3">
                <ProductPhoto
                  src="/images/landing/product-pashmina.jpg"
                  alt="Pashmina wrap"
                  className="size-14"
                  sizes="56px"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Pashmina wrap</p>
                  <p className="il-product-muted text-xs">Kathmandu Craft</p>
                </div>
                <span className="text-sm">Rs. 4,800</span>
              </div>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span>Delivery · Lalitpur</span>
                  <span>Rs. 150</span>
                </div>
                <div className="il-product-bar flex justify-between gap-3 border-t pt-3 font-medium">
                  <span>Total</span>
                  <span>Rs. 4,950</span>
                </div>
              </div>
              <div className="mt-5">{renderMethodPanel(active.id)}</div>
              <button type="button" className="il-btn il-btn-primary mt-4 w-full" onClick={() => setPaid(true)}>
                {active.action}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function renderMethodPanel(id: (typeof payments)[number]["id"]) {
  if (id === "fonepay") {
    return (
      <div className="rounded-xl border border-[var(--il-product-line)] p-4">
        <div className="flex items-center justify-between">
          <PaymentLogo id="fonepay" />
          <span className="il-badge">Scan to pay</span>
        </div>
        <div className="mx-auto mt-4 grid w-36 grid-cols-7 gap-1 rounded-lg bg-white p-3">
          {qrCells.map((cell, index) => (
            <span key={index} className={cn("aspect-square rounded-[2px]", cell ? "bg-neutral-900" : "bg-neutral-200")} />
          ))}
        </div>
        <p className="il-product-muted mt-3 text-center text-xs">FonePay QR · Rs. 4,950</p>
      </div>
    );
  }

  if (id === "stripe") {
    return (
      <div className="flex flex-col gap-2">
        <label className="text-xs">
          Card number
          <input className="il-field mt-1" defaultValue="4242 4242 4242 4242" readOnly />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs">
            Expiry
            <input className="il-field mt-1" defaultValue="12 / 28" readOnly />
          </label>
          <label className="text-xs">
            CVC
            <input className="il-field mt-1" defaultValue="123" readOnly />
          </label>
        </div>
      </div>
    );
  }

  if (id === "cod") {
    return (
      <div className="rounded-xl border border-[var(--il-product-line)] p-3 text-sm">
        <p className="font-medium">Deliver to Sita Rai</p>
        <p className="il-product-muted mt-1 text-xs">Jhamsikhel, Lalitpur · 98XXXXXXXX</p>
        <p className="mt-3 text-xs">Pay Rs. 4,950 in cash when the order arrives.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[var(--il-product-line)] p-3">
      <div className="flex items-center justify-between gap-3">
        <PaymentLogo id={id} />
        <span className="il-badge">Wallet</span>
      </div>
      <p className="mt-3 text-sm font-medium">Confirm Rs. 4,950</p>
      <p className="il-product-muted mt-1 text-xs">The wallet opens with this shop and total already set.</p>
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

const themes = [
  { id: "ivory", label: "Ivory", bg: "#f7f3ea", ink: "#1c1915", accent: "#4338ca" },
  { id: "indigo", label: "Indigo", bg: "#eef0ff", ink: "#1e1b4b", accent: "#4338ca" },
  { id: "night", label: "Night", bg: "#161616", ink: "#f4f4f1", accent: "#818cf8" },
] as const;

export function EditorStudio() {
  const [active, setActive] = useState<(typeof editorSections)[number]["id"]>("hero");
  const [viewport, setViewport] = useState<"desktop" | "phone">("desktop");
  const [theme, setTheme] = useState<(typeof themes)[number]["id"]>("ivory");
  const section = editorSections.find((item) => item.id === active) ?? editorSections[0];
  const palette = themes.find((item) => item.id === theme) ?? themes[0];
  const products = kathmanduProducts.slice(0, viewport === "phone" ? 2 : 3);

  return (
    <div className="il-product il-elevate overflow-hidden">
      <div className="il-product-bar flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 text-xs">
        <div className="flex items-center gap-3">
          <span className="font-mono tracking-[0.14em] uppercase">Storefront editor</span>
          <span className="il-badge">Home</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(["desktop", "phone"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setViewport(item)}
              className={cn("rounded-md px-2 py-1 capitalize", viewport === item ? "bg-[var(--il-indigo-soft)]" : "il-product-muted")}
            >
              {item}
            </button>
          ))}
          <span className="il-product-muted">·</span>
          {themes.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTheme(item.id)}
              className={cn("rounded-md px-2 py-1", theme === item.id ? "bg-[var(--il-indigo-soft)]" : "il-product-muted")}
            >
              {item.label}
            </button>
          ))}
          <span className="il-btn il-btn-primary min-h-8 px-3 text-xs">Publish</span>
        </div>
      </div>
      <div className="grid lg:grid-cols-[160px_1fr_200px]">
        <aside className="il-product-bar border-b p-3 lg:border-r lg:border-b-0">
          <p className="il-product-muted mb-3 font-mono text-[10px] tracking-[0.16em] uppercase">Sections</p>
          <div className="flex flex-col gap-1">
            {editorSections.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(item.id)}
                className={cn(
                  "rounded-md px-3 py-2 text-left text-sm",
                  active === item.id ? "bg-[var(--il-indigo-soft)]" : "il-product-muted",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </aside>
        <div className="p-4">
          <div
            className={cn("mx-auto overflow-hidden rounded-xl border", viewport === "phone" ? "max-w-[280px]" : "max-w-none")}
            style={{ background: palette.bg, color: palette.ink, borderColor: "color-mix(in srgb, currentColor 12%, transparent)" }}
          >
            <div className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="font-medium">Kathmandu Craft</span>
              <span className="opacity-70">Shop · Cart · 2</span>
            </div>
            {active === "hero" ? (
              <div className="relative mx-3 overflow-hidden rounded-lg">
                <ProductPhoto
                  src="/images/landing/storefront-hero.jpg"
                  alt="Kathmandu Craft editorial storefront banner"
                  className="aspect-[16/9]"
                  sizes="(max-width: 768px) 100vw, 640px"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                  <h3 className="text-xl font-semibold tracking-tight">{section.title}</h3>
                  <p className="mt-1 text-sm opacity-90">{section.body}</p>
                </div>
              </div>
            ) : (
              <div className="mx-3 rounded-lg px-4 py-5" style={{ background: "color-mix(in srgb, currentColor 6%, transparent)" }}>
                <h3 className="text-xl font-semibold tracking-tight">{section.title}</h3>
                <p className="mt-2 text-sm leading-6 opacity-80">{section.body}</p>
              </div>
            )}
            <div className={cn("grid gap-2 p-3", viewport === "phone" ? "grid-cols-2" : "grid-cols-3")}>
              {products.map((product) => (
                <article
                  key={product.id}
                  className="overflow-hidden rounded-lg"
                  style={{ background: theme === "night" ? "#222222" : "rgba(255,255,255,0.78)", color: palette.ink }}
                >
                  <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="180px" />
                  <div className="p-2 text-[11px]">
                    <p className="font-medium">{product.name}</p>
                    <p>{product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <aside className="il-product-bar hidden border-t p-4 lg:block lg:border-t-0 lg:border-l">
          <p className="il-product-muted font-mono text-[10px] tracking-[0.16em] uppercase">Inspector</p>
          <label className="mt-4 block text-xs">
            Headline
            <input className="il-field mt-1" value={section.title} readOnly />
          </label>
          <p className="mt-4 text-xs">Theme</p>
          <div className="mt-2 flex gap-2">
            {themes.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                onClick={() => setTheme(item.id)}
                className={cn("size-7 rounded-md border", theme === item.id ? "border-[var(--il-indigo)]" : "border-[var(--il-product-line)]")}
                style={{ background: item.bg }}
              />
            ))}
          </div>
          <p className="il-product-muted mt-4 text-xs">Accent</p>
          <div className="mt-2 h-8 rounded-md" style={{ background: palette.accent }} />
          <p className="il-product-muted mt-4 text-xs">Spacing · Comfortable</p>
        </aside>
      </div>
    </div>
  );
}

const catalog = kathmanduProducts.map((product) => ({
  ...product,
  units: product.id === "lokta" ? 3 : product.id === "pashmina" ? 18 : product.id === "brass" ? 11 : 7,
}));

const orders = [
  { id: "1042", customer: "Sita R.", total: "Rs. 4,950", method: "eSewa", state: "Paid" },
  { id: "1041", customer: "Anil K.", total: "Rs. 1,400", method: "COD", state: "Pack" },
  { id: "1040", customer: "Mina T.", total: "Rs. 3,250", method: "Khalti", state: "Paid" },
] as const;

export function CatalogBoard() {
  const [tab, setTab] = useState<"catalog" | "orders">("catalog");
  const [selected, setSelected] = useState(catalog[1]?.id ?? catalog[0].id);
  const product = useMemo(() => catalog.find((item) => item.id === selected) ?? catalog[0], [selected]);

  return (
    <div className="il-product il-elevate overflow-hidden">
      <div className="il-product-bar flex items-center justify-between border-b px-4 py-3 text-xs">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setTab("catalog")}
            className={cn("rounded-md px-2 py-1", tab === "catalog" ? "bg-[var(--il-indigo-soft)] font-medium" : "il-product-muted")}
          >
            Catalog
          </button>
          <button
            type="button"
            onClick={() => setTab("orders")}
            className={cn("rounded-md px-2 py-1", tab === "orders" ? "bg-[var(--il-indigo-soft)] font-medium" : "il-product-muted")}
          >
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
                  "il-product-bar grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 border-b px-4 py-3 text-left last:border-b-0",
                  selected === item.id ? "bg-[var(--il-indigo-soft)]" : "",
                )}
              >
                <ProductPhoto src={item.image} alt={item.name} className="size-12" sizes="48px" />
                <span>
                  <span className="block text-sm">{item.name}</span>
                  <span className="il-product-muted text-xs">{item.stock}</span>
                </span>
                <span className="text-sm">{item.price}</span>
              </button>
            ))}
          </div>
          <div className="il-product-bar border-t p-4 lg:border-t-0 lg:border-l">
            <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="320px" />
            <p className="il-product-muted mt-4 font-mono text-[11px] tracking-[0.16em] uppercase">Selected product</p>
            <h3 className="mt-2 text-xl font-semibold">{product.name}</h3>
            <p className="mt-1 text-sm">{product.price}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="il-badge">★ {product.rating}</span>
              <span className="il-badge il-badge-soft">{product.stock}</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[var(--il-product-line)]">
              <div
                className={product.units <= 3 ? "h-full rounded-full bg-amber-500" : "h-full rounded-full bg-emerald-600"}
                style={{ width: `${Math.min(product.units * 5, 100)}%` }}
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
  banner,
  products,
}: {
  shop: string;
  city: string;
  headline: string;
  banner: string;
  products: { name: string; price: string; image: string; rating: string }[];
}) {
  return (
    <div className="il-storefront flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 text-xs">
        <span className="font-medium">{shop}</span>
        <span className="opacity-70">{city}</span>
      </div>
      <div className="relative mx-3 overflow-hidden rounded-lg">
        <ProductPhoto src={banner} alt={`${shop} storefront`} className="aspect-[16/9]" sizes="(max-width: 768px) 100vw, 360px" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3 text-white">
          <p className="text-sm font-semibold tracking-tight">{headline}</p>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-2 p-3">
        {products.map((product) => (
          <article key={product.name} className="il-product-card">
            <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="160px" />
            <div className="p-2">
              <p className="truncate text-[11px] font-medium">{product.name}</p>
              <p className="text-[11px]">{product.price}</p>
              <p className="text-[10px] opacity-70">★ {product.rating}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
