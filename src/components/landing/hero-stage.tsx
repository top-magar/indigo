import { Check, ChevronRight } from "lucide-react";
import { ProductPhoto } from "./product-photo";

const featured = [
  { name: "Lokta Journal", price: "Rs. 1,450", image: "/images/landing/product-lokta.jpg" },
  { name: "Brass Oil Lamp", price: "Rs. 3,850", image: "/images/landing/product-brass.jpg" },
  { name: "Indigo Pashmina", price: "Rs. 4,950", image: "/images/landing/product-pashmina.jpg" },
];

export function HeroStage() {
  return (
    <div className="il-hero-stage relative mx-auto w-full max-w-[580px] lg:max-w-none">
      <div className="il-hero-card relative z-10">
        <div className="il-hero-wash" aria-hidden />
        <div className="il-storefront il-elevate relative z-10 overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--il-product-line)] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="il-mark il-mark-sm">
                <svg viewBox="0 0 32 32" className="size-3.5" fill="currentColor" aria-hidden>
                  <path d="M16 2.4 18.35 13.65 29.6 16 18.35 18.35 16 29.6 13.65 18.35 2.4 16 13.65 13.65Z" />
                </svg>
              </span>
              <p className="text-sm font-semibold tracking-tight">Kathmandu Craft</p>
            </div>
            <div className="hidden items-center gap-3 text-xs text-[var(--il-product-muted)] sm:flex">
              <span>Shop</span>
              <span>About</span>
              <span>Journal</span>
              <span aria-hidden>Bag</span>
            </div>
          </div>
          <div className="relative mx-3 mt-3 overflow-hidden rounded-xl">
            <ProductPhoto
              src="/images/landing/storefront-hero.jpg"
              alt="Indigo pashmina, Lokta journal, and brass lamp on a travertine table"
              className="aspect-[16/9]"
              sizes="(max-width: 1024px) 100vw, 560px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/20 to-transparent p-4 text-white sm:p-5">
              <p className="text-xs tracking-wide text-white/80">Timeless by Nature</p>
              <p className="mt-1 max-w-[14rem] text-xl font-semibold tracking-tight sm:text-2xl">Indigo Pashmina Shawl</p>
              <p className="mt-2 max-w-[13rem] text-xs leading-5 text-white/85">Handwoven in Nepal. Dyed with intention.</p>
              <span className="mt-3 inline-flex rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-neutral-900">Shop now</span>
            </div>
          </div>
          <div className="px-3 pt-3 pb-4 lg:pb-[5.75rem]">
            <p className="text-xs font-medium">Featured products</p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {featured.map((product) => (
                <article key={product.name} className="il-product-card">
                  <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="160px" />
                  <div className="p-2">
                    <p className="text-[11px] leading-4 font-medium">{product.name}</p>
                    <p className="mt-1 text-[11px]">{product.price}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:contents">
        <div className="il-float-card il-elevate lg:absolute lg:bottom-4 lg:left-0 lg:z-20 lg:w-[292px]">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
              <Check className="size-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="whitespace-nowrap text-sm font-medium">Paid via eSewa · Rs. 4,950</p>
              <p className="il-product-muted mt-0.5 text-xs">Moments ago</p>
            </div>
            <ChevronRight className="size-4 shrink-0 text-[var(--il-product-muted)]" />
          </div>
        </div>

        <div className="il-float-card il-elevate lg:absolute lg:right-0 lg:-bottom-2 lg:z-20 lg:w-[228px]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium dark:hidden">Revenue (NPR)</p>
            <p className="hidden text-xs font-medium dark:block">Live Sales (NPR)</p>
            <span className="il-product-muted text-[11px]">Last 30 days</span>
          </div>
          <p className="mt-2 text-2xl font-semibold tracking-tight">Rs. 382,450</p>
          <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">↑ 28.6%</p>
          <svg viewBox="0 0 200 56" className="mt-3 h-14 w-full" aria-hidden>
            <defs>
              <linearGradient id="il-spark" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--il-indigo)" stopOpacity="0.35" />
                <stop offset="100%" stopColor="var(--il-indigo)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 40 C 18 38, 28 28, 42 30 C 58 32, 68 18, 84 22 C 100 26, 112 14, 128 16 C 146 18, 158 10, 176 12 C 188 13, 194 8, 200 6 L 200 56 L 0 56 Z"
              fill="url(#il-spark)"
            />
            <path
              d="M0 40 C 18 38, 28 28, 42 30 C 58 32, 68 18, 84 22 C 100 26, 112 14, 128 16 C 146 18, 158 10, 176 12 C 188 13, 194 8, 200 6"
              fill="none"
              stroke="var(--il-indigo)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
