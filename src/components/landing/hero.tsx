import { EditorStudio } from "./previews";

export function LandingHero() {
  return (
    <section className="il-band">
      <div className="il-shell il-section">
        <div className="grid items-end gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="il-hero-copy flex flex-col gap-5">
            <p className="il-kicker">00 / Nepal commerce</p>
            <h1 className="il-display">Open a store your customers can actually buy from.</h1>
            <p className="il-copy max-w-xl">
              Design the storefront, keep the catalog live, and take eSewa, Khalti, FonePay, cash on delivery, or Stripe — without writing code.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="/signup" className="il-btn il-btn-primary">
                Start your store
              </a>
              <a href="/features" className="il-btn il-btn-ghost">
                See the product
              </a>
            </div>
          </div>
          <div className="il-hero-preview">
            <EditorStudio />
          </div>
        </div>
      </div>
    </section>
  );
}
