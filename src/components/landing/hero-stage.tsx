import { PaymentLogo } from "./payment-logos";
import { ProductPhoto } from "./product-photo";
import { kathmanduProducts } from "@/data/landing/products";

export function HeroStage() {
  const featured = kathmanduProducts.slice(0, 3);

  return (
    <div className="il-hero-stage relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div className="il-hero-wash" aria-hidden />
      <div className="il-storefront il-elevate relative z-10 overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--il-product-line)] px-4 py-3">
          <div>
            <p className="text-sm font-semibold tracking-tight">Kathmandu Craft</p>
            <p className="il-product-muted text-[11px]">Patan · ships across Nepal</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="il-badge">Live</span>
            <span className="il-product-muted text-xs">Cart · 2</span>
          </div>
        </div>
        <div className="relative mx-3 mt-3 overflow-hidden rounded-lg">
          <ProductPhoto
            src="/landing/storefront-hero.jpg"
            alt="Kathmandu Craft table with indigo pashmina, Lokta journal, and Patan brass lamp"
            className="aspect-[16/9]"
            sizes="(max-width: 1024px) 100vw, 560px"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-4 text-white">
            <p className="font-mono text-[10px] tracking-[0.16em] uppercase">Kathmandu Valley</p>
            <p className="mt-1 text-lg font-semibold tracking-tight">Handmade goods, ready to ship</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {featured.map((product) => (
            <article key={product.id} className="il-product-card">
              <div className="relative">
                <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="160px" />
                {product.badge ? (
                  <span className="il-badge il-badge-on-photo absolute top-1.5 left-1.5">{product.badge}</span>
                ) : null}
              </div>
              <div className="p-2">
                <p className="text-[11px] leading-4 font-medium">{product.name}</p>
                <p className="mt-1 text-[11px]">{product.price}</p>
                <p className="il-product-muted text-[10px]">★ {product.rating}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:contents">
        <div className="il-float-card il-elevate lg:absolute lg:-bottom-10 lg:left-0 lg:z-20 lg:w-[220px]">
          <div className="flex items-center justify-between gap-2">
            <PaymentLogo id="esewa" />
            <span className="il-badge il-badge-paid">Paid</span>
          </div>
          <p className="mt-3 text-sm font-medium">Order #1042</p>
          <p className="il-product-muted mt-1 text-xs">Sita R. · Lalitpur</p>
          <p className="mt-3 text-lg font-semibold tracking-tight">Rs. 4,950</p>
        </div>

        <div className="il-float-card il-elevate lg:absolute lg:top-[5.75rem] lg:right-0 lg:z-20 lg:w-[200px]">
          <p className="il-product-muted font-mono text-[10px] tracking-[0.16em] uppercase">Today</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight">Rs. 38,400</p>
          <p className="il-product-muted mt-1 text-xs">12 orders · 9 paid online</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--il-product-line)]">
            <div className="h-full w-[72%] rounded-full bg-[var(--il-indigo)]" />
          </div>
        </div>
      </div>
    </div>
  );
}
