import type { Metadata } from "next";
import { CatalogSection } from "@/components/landing/catalog-section";
import { CtaSection } from "@/components/landing/cta-section";
import { EditorSection } from "@/components/landing/editor-section";
import { LandingBand } from "@/components/landing/band";
import { PaymentLogoStrip } from "@/components/landing/payment-logos";
import { PaymentsSection } from "@/components/landing/payments-section";
import { ProductPhoto } from "@/components/landing/product-photo";
import { MarketingShell } from "@/components/landing/shell";
import { kathmanduProducts } from "@/data/landing/products";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Drag-and-drop storefront editor, live catalog, and Nepali payments: eSewa, Khalti, FonePay, cash on delivery, and Stripe.",
};

export default function FeaturesPage() {
  return (
    <MarketingShell>
      <LandingBand>
        <div className="il-reveal max-w-2xl">
          <p className="il-kicker">Features</p>
          <h1 className="il-display mt-4">The shop tools, without the developer queue.</h1>
          <p className="il-copy mt-4">
            Indigo gives Nepali merchants a visual editor, a live catalog, and checkout that already knows eSewa, Khalti, FonePay, cash on delivery, and Stripe.
          </p>
        </div>
        <div className="il-reveal mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kathmanduProducts.map((product) => (
            <article key={product.id} className="il-product-card">
              <ProductPhoto src={product.image} alt={product.name} className="aspect-[4/3]" sizes="240px" />
              <div className="p-3">
                <p className="text-sm font-medium">{product.name}</p>
                <p className="mt-1 text-sm">{product.price}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="il-reveal">
          <PaymentLogoStrip />
        </div>
      </LandingBand>
      <EditorSection />
      <CatalogSection />
      <PaymentsSection />
      <CtaSection />
    </MarketingShell>
  );
}
