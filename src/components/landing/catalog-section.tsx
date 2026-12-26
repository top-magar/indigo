import { LandingBand } from "./band";
import { CatalogBoard } from "./previews";

export function CatalogSection() {
  return (
    <LandingBand id="catalog">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">02 / Catalog</p>
        <h2 className="il-heading mt-4">Products, prices, and orders stay in one place.</h2>
        <p className="il-copy mt-4">
          Change a rupee price or stock count and the storefront follows. When an order lands, you can see who paid with eSewa, Khalti, or cash on delivery.
        </p>
      </div>
      <div className="il-reveal mt-10">
        <CatalogBoard />
      </div>
    </LandingBand>
  );
}
