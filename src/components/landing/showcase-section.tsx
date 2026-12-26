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
        products={[
          ["Pashmina wrap", "Rs. 4,800"],
          ["Lokta journal", "Rs. 1,250"],
          ["Brass diya", "Rs. 2,100"],
          ["Singing bowl", "Rs. 3,600"],
        ]}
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
        products={[
          ["Cotton kurta", "Rs. 2,400"],
          ["Dhaka scarf", "Rs. 1,150"],
          ["Wool shawl", "Rs. 3,200"],
          ["Everyday tote", "Rs. 1,650"],
        ]}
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
        products={[
          ["Ilam tea", "Rs. 650"],
          ["Timur pack", "Rs. 280"],
          ["Sel roti mix", "Rs. 420"],
          ["Gift hamper", "Rs. 2,900"],
        ]}
      />
    ),
  },
];

export function ShowcaseSection() {
  return (
    <LandingBand id="showcase">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">04 / Showcase</p>
        <h2 className="il-heading mt-4">Whatever you sell, the storefront can look composed.</h2>
        <p className="il-copy mt-3">
          Demo shops for crafts, clothing, and pantry goods. These previews are rendered interfaces, so they stay sharp on every screen.
        </p>
      </div>
      <div className="il-hairline-grid mt-10 md:grid-cols-3">
        {shops.map((shop) => (
          <article key={shop.title} className="il-reveal bg-[var(--il-bg-elevated)]">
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
