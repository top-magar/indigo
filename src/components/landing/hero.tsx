import { ArrowRight } from "lucide-react";
import { HeroStage } from "./hero-stage";

export function LandingHero() {
  return (
    <section className="il-band il-hero">
      <div className="il-shell il-section">
        <div className="grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="il-hero-copy flex flex-col gap-5">
            <h1 className="il-display max-w-[11.5ch]">Open a store your customers love buying from.</h1>
            <p className="il-copy max-w-xl">
              Beautiful visual storefronts for Nepal. Built for discovery, designed for conversion. Accept local payments with eSewa, Khalti, FonePay, cash on delivery, and more.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="/signup" className="il-btn il-btn-primary">
                Start your store
                <ArrowRight className="size-4" />
              </a>
              <a href="/features" className="il-btn il-btn-ghost">
                Explore features
              </a>
            </div>
          </div>
          <div className="il-hero-preview">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
