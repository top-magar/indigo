import { LandingBand } from "./band";

export function CtaSection() {
  return (
    <LandingBand id="publish">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">07 / Publish</p>
        <h2 className="il-heading mt-4">Your storefront is one afternoon away.</h2>
        <p className="il-copy mt-4">
          Open the shop, design the pages, connect payments, and publish. Then share the link with customers who already message you to order.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
