import type { ReactNode } from "react";
import { LandingFooter } from "./footer";
import { LandingHeader } from "./header";
import { MarketingMotion } from "./motion";

export function MarketingShell({ children }: { children: ReactNode }) {
  return (
    <MarketingMotion>
      <LandingHeader />
      <main id="main-content">{children}</main>
      <LandingFooter />
    </MarketingMotion>
  );
}
