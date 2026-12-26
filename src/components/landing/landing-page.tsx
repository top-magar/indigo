import { landingFaqs } from "@/data/landing/home";
import { CatalogSection } from "./catalog-section";
import { CtaSection } from "./cta-section";
import { EditorSection } from "./editor-section";
import { FaqSection } from "./faq-section";
import { LandingHero } from "./hero";
import { MetricsBar } from "./metrics-bar";
import { PaymentsSection } from "./payments-section";
import { MarketingShell } from "./shell";
import { ShowcaseSection } from "./showcase-section";
import { WorkflowSection } from "./workflow-section";

export function LandingPage() {
  return (
    <MarketingShell>
      <LandingHero />
      <MetricsBar />
      <EditorSection />
      <CatalogSection />
      <PaymentsSection />
      <ShowcaseSection />
      <WorkflowSection />
      <FaqSection items={landingFaqs} />
      <CtaSection />
    </MarketingShell>
  );
}
