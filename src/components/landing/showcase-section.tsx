import { kathmanduProducts, lalitpurProducts, pokharaProducts } from "@/data/landing/products";
import { LandingBand } from "./band";
import { StorefrontPreview } from "./previews";

const shops = [
  {
    title: "Kathmandu Craft",
    category: "Handmade goods",
    preview: (
      <StorefrontPreview
        shop="Kathmandu Craft"
        city="Kathmandu"
        headline="Made in the valley"
        banner="/images/landing/storefront-hero.jpg"
        products={kathmanduProducts}
      />
    ),
  },
  {
    title: "Pokhara Threads",
    category: "Clothing",
    preview: (
      <StorefrontPreview
        shop="Pokhara Threads"
        city="Pokhara"
        headline="Clothes for lake-city weather"
        banner="/images/landing/product-dhaka-scarf.jpg"
        products={pokharaProducts}
      />
    ),
  },
  {
    title: "Lalitpur Pantry",
    category: "Food and gifts",
    preview: (
      <StorefrontPreview
        shop="Lalitpur Pantry"
        city="Lalitpur"
        headline="Tea, spices, and festival boxes"
        banner="/images/landing/product-gift-hamper.jpg"
        products={lalitpurProducts}
      />
    ),
  },
];

export function ShowcaseSection() {
  return (
    <LandingBand id="showcase" invert>
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">04 / Showcase</p>
        <h2 className="il-heading mt-4">Whatever you sell, the storefront can look composed.</h2>
        <p className="il-copy mt-3">
          Demo shops for crafts, clothing, and pantry goods. Real product photography, rupee prices, and the same checkout your customers will use.
        </p>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {shops.map((shop) => (
          <article key={shop.title} className="il-reveal il-elevate overflow-hidden rounded-xl border border-[var(--il-line)] bg-[var(--il-bg-elevated)]">
            {shop.preview}
            <div className="border-t border-[var(--il-line)] px-4 py-3">
              <p className="text-sm font-medium">{shop.title}</p>
              <p className="text-xs text-[var(--il-muted)]">{shop.category}</p>
            </div>
          </article>
        ))}
      </div>
    </LandingBand>
  );
}
