import { cn } from "@/shared/utils";

function WindowChrome({
  url,
  saved = true,
}: {
  url: string;
  saved?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-white/10 px-3 py-2 text-[11px] text-zinc-300">
      <div className="flex items-center gap-1.5" aria-hidden>
        <span className="size-2 rounded-full bg-zinc-600" />
        <span className="size-2 rounded-full bg-zinc-600" />
        <span className="size-2 rounded-full bg-zinc-600" />
      </div>
      <span className="truncate px-2">{url}</span>
      <span className={cn("font-medium", saved ? "text-emerald-300" : "text-amber-300")}>
        {saved ? "Saved" : "Draft"}
      </span>
    </div>
  );
}

export function EditorPreview() {
  return (
    <div className="il-preview">
      <WindowChrome url="yourstore.indigo.com.np/editor" />
      <div className="grid min-h-[280px] grid-cols-1 md:grid-cols-[140px_1fr_150px]">
        <aside className="hidden border-r border-white/10 p-3 md:block">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-400 uppercase">
            Sections
          </p>
          <ul className="flex flex-col gap-1.5 text-xs text-zinc-200">
            {["Hero", "Product grid", "Testimonials", "Checkout strip"].map((item, index) => (
              <li
                key={item}
                className={cn(
                  "rounded-md px-2 py-1.5",
                  index === 0 ? "bg-indigo-500/20 text-white" : "bg-white/5",
                )}
              >
                {item}
              </li>
            ))}
          </ul>
        </aside>
        <div className="bg-[#0a0a10] p-3">
          <div className="mb-3 flex items-center justify-between text-[11px] text-zinc-300">
            <span className="font-medium text-white">Kathmandu Craft</span>
            <span>Shop · About · Contact · Cart · 2</span>
          </div>
          <div className="rounded-xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 to-transparent p-5">
            <p className="text-[10px] font-semibold tracking-[0.18em] text-indigo-200 uppercase">
              Demo content
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
              Handmade in the Kathmandu Valley
            </h3>
            <p className="mt-2 max-w-md text-sm text-zinc-300">
              Wool shawls, brass lamps, and paper goods — ready for eSewa, Khalti, or cash on delivery.
            </p>
            <div className="mt-4 inline-flex rounded-full bg-indigo-500 px-3 py-1.5 text-xs font-medium text-white">
              Shop the collection
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[
              ["Pashmina wrap", "Rs 4,800"],
              ["Lokta journal", "Rs 1,250"],
              ["Brass diya", "Rs 2,100"],
            ].map(([name, price]) => (
              <div key={name} className="rounded-lg border border-white/10 bg-white/5 p-2">
                <div className="mb-2 h-12 rounded-md bg-gradient-to-br from-indigo-400/30 to-violet-500/10" />
                <p className="truncate text-[11px] text-white">{name}</p>
                <p className="text-[11px] text-zinc-300">{price}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="hidden border-l border-white/10 p-3 md:block">
          <p className="mb-3 text-[10px] font-semibold tracking-[0.16em] text-zinc-400 uppercase">
            Design
          </p>
          <div className="flex flex-col gap-2 text-xs text-zinc-200">
            <div className="rounded-md bg-white/5 px-2 py-1.5">Layout · Flex</div>
            <div className="rounded-md bg-white/5 px-2 py-1.5">Direction · Column</div>
            <div className="rounded-md bg-white/5 px-2 py-1.5">Gap · 24px</div>
            <div className="rounded-md bg-indigo-500/20 px-2 py-1.5 text-white">Publish storefront</div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function CatalogPreview() {
  const rows = [
    ["Pashmina wrap", "In stock · 18", "Rs 4,800"],
    ["Lokta journal", "Low stock · 3", "Rs 1,250"],
    ["Brass diya", "In stock · 11", "Rs 2,100"],
    ["Dhaka tote", "In stock · 9", "Rs 1,650"],
  ];

  return (
    <div className="il-preview">
      <WindowChrome url="dashboard.indigo.com.np/products" />
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white">Live catalog</p>
            <p className="text-xs text-zinc-300">Prices and stock feed every storefront section.</p>
          </div>
          <span className="rounded-full bg-indigo-500/20 px-2 py-1 text-[11px] text-indigo-100">
            4 products
          </span>
        </div>
        <div className="overflow-hidden rounded-xl border border-white/10">
          {rows.map(([name, stock, price]) => (
            <div
              key={name}
              className="grid grid-cols-[1fr_auto] gap-2 border-b border-white/10 px-3 py-2.5 last:border-b-0 sm:grid-cols-[1.4fr_1fr_auto]"
            >
              <span className="text-sm text-white">{name}</span>
              <span className="hidden text-xs text-zinc-300 sm:block">{stock}</span>
              <span className="text-sm text-zinc-100">{price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PaymentsPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="il-preview">
      <WindowChrome url="yourstore.indigo.com.np/checkout" />
      <div className={cn("grid gap-4 p-4", compact ? "grid-cols-1" : "md:grid-cols-[1.1fr_0.9fr]")}>
        <div>
          <p className="text-sm font-medium text-white">Checkout</p>
          {compact ? null : (
            <p className="mt-1 text-xs text-zinc-300">Customers pay the way they already pay in Nepal.</p>
          )}
          <div className={cn("mt-4 grid gap-2", compact ? "grid-cols-2" : "grid-cols-2")}>
            {[
              ["eSewa", "Wallet"],
              ["Khalti", "Wallet"],
              ["FonePay", "QR / bank"],
              ["Cash on delivery", "Pay at door"],
              ["Stripe", "Cards"],
            ].map(([name, hint]) => (
              <div key={name} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-sm font-medium whitespace-nowrap text-white">{name}</p>
                <p className="text-xs text-zinc-300">{hint}</p>
              </div>
            ))}
          </div>
        </div>
        {compact ? null : (
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs tracking-wide text-zinc-300 uppercase">Order summary</p>
          <div className="mt-3 flex justify-between gap-3 text-sm text-zinc-200">
            <span>Pashmina wrap</span>
            <span className="shrink-0">Rs 4,800</span>
          </div>
          <div className="mt-2 flex justify-between gap-3 text-sm text-zinc-200">
            <span>Delivery · Lalitpur</span>
            <span className="shrink-0">Rs 150</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-white/10 pt-3 text-sm font-medium text-white">
            <span>Total</span>
            <span>Rs 4,950</span>
          </div>
          <div className="mt-4 rounded-lg bg-indigo-500 px-3 py-2 text-center text-sm font-medium text-white">
            Pay with eSewa
          </div>
        </div>
        )}
      </div>
    </div>
  );
}

export function OrdersPreview() {
  return (
    <div className="il-preview">
      <WindowChrome url="dashboard.indigo.com.np/orders" />
      <div className="p-4">
        <p className="text-sm font-medium text-white">Today’s orders</p>
        <div className="mt-3 flex flex-col gap-2">
          {[
            ["#1842", "Asha Gurung", "Paid · eSewa", "Rs 4,950"],
            ["#1841", "Bikash Rai", "COD · Pack", "Rs 1,800"],
            ["#1840", "Nima Sherpa", "Paid · Khalti", "Rs 3,250"],
          ].map(([id, name, status, total]) => (
            <div
              key={id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2.5"
            >
              <div>
                <p className="text-sm text-white">
                  {id} · {name}
                </p>
                <p className="text-xs text-zinc-300">{status}</p>
              </div>
              <span className="text-sm text-zinc-100">{total}</span>
            </div>
          ))}
        </div>
      </div>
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
    <div className="il-storefront flex h-full flex-col p-4">
      <div className="mb-4 flex items-center justify-between text-xs text-zinc-300">
        <span className="font-medium text-white">{shop}</span>
        <span>{city}</span>
      </div>
      <div className="rounded-xl bg-gradient-to-br from-indigo-500/25 to-transparent p-4">
        <p className="text-[10px] font-semibold tracking-[0.16em] text-indigo-200 uppercase">
          Demo storefront
        </p>
        <p className="mt-2 text-lg font-semibold tracking-tight text-white">{headline}</p>
      </div>
      <div className="mt-3 grid flex-1 grid-cols-2 gap-2">
        {products.map(([name, price]) => (
          <div key={name} className="rounded-lg border border-white/10 bg-white/5 p-2">
            <div className="mb-2 h-10 rounded-md bg-gradient-to-br from-violet-400/25 to-indigo-500/10" />
            <p className="truncate text-[11px] text-white">{name}</p>
            <p className="text-[11px] text-zinc-300">{price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
