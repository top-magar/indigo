import { HeroStage } from "./hero-stage";

export function LandingHero() {
  return (
    <section className="il-band il-hero">
      <div className="il-shell il-section">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="il-hero-copy flex flex-col gap-5">
            <p className="il-kicker">00 / Nepal commerce</p>
            <h1 className="il-display">Open a store your customers can actually buy from.</h1>
            <p className="il-copy max-w-xl">
              Design a Kathmandu Craft storefront, keep the catalog live, and take eSewa, Khalti, FonePay, cash on delivery, or Stripe — without writing code.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="/signup" className="il-btn il-btn-primary">
                Start your store
              </a>
              <a href="/features" className="il-btn il-btn-ghost">
                See the product
              </a>
            </div>
            <p className="text-sm text-[var(--il-muted)]">Starter is free. Growth unlocks wallets, cards, and a custom domain.</p>
          </div>
          <div className="il-hero-preview">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  );
}
