import { LandingBand } from "./band";

export function CtaSection() {
  return (
    <LandingBand id="publish" invert>
      <div className="il-reveal mx-auto max-w-3xl text-center">
        <p className="il-kicker justify-center">07 / Publish</p>
        <h2 className="il-heading mt-4">Your storefront is one afternoon away.</h2>
        <p className="il-copy mx-auto mt-4 max-w-2xl">
          Open the shop, design the pages, connect payments, and publish. Then share the link with customers who already message you to order.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="/signup" className="il-btn il-btn-primary">
            Start your store
          </a>
          <a href="/pricing" className="il-btn il-btn-ghost">
            Compare plans
          </a>
        </div>
      </div>
    </LandingBand>
  );
}
