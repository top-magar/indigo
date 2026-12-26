import { LandingBand } from "./band";

const steps = [
  {
    index: "01",
    title: "Open",
    body: "Name the shop, keep Nepal as the market, and Indigo prepares catalog, checkout, and the dashboard.",
  },
  {
    index: "02",
    title: "Design",
    body: "Drag sections onto the page, edit the words customers will read, and preview before you publish.",
  },
  {
    index: "03",
    title: "Sell",
    body: "Add products once. Customers pay with cash on delivery, or with wallets and cards on Growth.",
  },
  {
    index: "04",
    title: "Publish",
    body: "Share the store link on Facebook, Instagram, or Viber and start taking the first orders.",
  },
];

export function WorkflowSection() {
  return (
    <LandingBand id="how-it-works">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">05 / Workflow</p>
        <h2 className="il-heading mt-4">From an empty shop name to a live storefront.</h2>
      </div>
      <div className="il-hairline-grid mt-10 md:grid-cols-4">
        {steps.map((step) => (
          <article key={step.index} className="il-reveal p-5">
            <p className="il-kicker">{step.index}</p>
            <h3 className="mt-4 text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="il-copy mt-2 text-sm">{step.body}</p>
          </article>
        ))}
      </div>
    </LandingBand>
  );
}
