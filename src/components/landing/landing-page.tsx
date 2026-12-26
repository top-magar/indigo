import { landingFaqs } from "@/data/landing/home";
import { CatalogSection } from "./catalog-section";
import { CtaSection } from "./cta-section";
import { EditorSection } from "./editor-section";
import { FaqSection } from "./faq-section";
import { LandingHero } from "./hero";
import { PaymentTrustStrip } from "./payment-trust-strip";
import { PaymentsSection } from "./payments-section";
import { MarketingShell } from "./shell";
import { ShowcaseSection } from "./showcase-section";
import { WorkflowSection } from "./workflow-section";

export function LandingPage() {
  return (
    <MarketingShell>
      <LandingHero />
      <PaymentTrustStrip />
      <EditorSection />
      <PaymentsSection />
      <CatalogSection />
      <ShowcaseSection />
      <WorkflowSection />
      <FaqSection items={landingFaqs} />
      <CtaSection />
    </MarketingShell>
  );
}
