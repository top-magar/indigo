import type { Metadata } from "next";
import { FaqSection } from "@/components/landing/faq-section";
import { LandingBand } from "@/components/landing/band";
import { MarketingShell } from "@/components/landing/shell";
import { pricingFaqs, pricingPlans } from "@/data/landing/home";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Starter, Growth, and Enterprise plans for Nepali merchants, billed in Rs.",
};

const comparison = [
  ["Visual storefront editor", "Included", "Included", "Included"],
  ["Products", "Up to 100", "Unlimited", "Unlimited"],
  ["Cash on delivery", "Included", "Included", "Included"],
  ["eSewa, Khalti, FonePay, Stripe", "—", "Included", "Included"],
  ["Custom domain", "—", "Included", "Included"],
  ["Multi-store", "—", "—", "Included"],
] as const;

export default function PricingPage() {
  return (
    <MarketingShell>
      <LandingBand>
        <div className="il-reveal max-w-2xl">
          <p className="il-kicker">Pricing</p>
          <h1 className="il-display mt-4">Plans in rupees, sized for a real shop.</h1>
          <p className="il-copy mt-4">
            Start free, then move to Growth when you need online payments and a custom domain. Enterprise is for multi-brand operations.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {pricingPlans.map((plan) => {
            const featured = "featured" in plan && plan.featured;
            return (
              <article key={plan.id} className={`il-reveal il-plan rounded-xl ${featured ? "il-plan-featured" : ""}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="il-kicker">{plan.name}</p>
                  {featured ? <span className="il-badge">Most shops</span> : null}
                </div>
                <p className="mt-4 text-4xl font-semibold tracking-tight">{plan.price}</p>
                <p className="mt-1 text-sm text-[var(--il-muted)]">{plan.period}</p>
                <p className="il-copy mt-4 text-sm">{plan.summary}</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2 text-sm text-[var(--il-body)]">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <a href={plan.cta.href} className={`il-btn mt-8 ${featured ? "il-btn-primary" : "il-btn-ghost"}`}>
                  {plan.cta.label}
                </a>
              </article>
            );
          })}
        </div>
      </LandingBand>

      <LandingBand>
        <div className="il-reveal">
          <p className="il-kicker">Compare</p>
          <h2 className="il-heading mt-4">Storefront and payment features by plan.</h2>
        </div>
        <div className="mt-8 grid gap-3 md:hidden">
          {comparison.map((row) => (
            <article key={row[0]} className="rounded-xl border border-[var(--il-line)] bg-[var(--il-bg-elevated)] p-4">
              <p className="text-sm font-medium">{row[0]}</p>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-xs text-[var(--il-body)]">
                <div>
                  <dt className="text-[var(--il-muted)]">Starter</dt>
                  <dd className="mt-1">{row[1]}</dd>
                </div>
                <div>
                  <dt className="text-[var(--il-muted)]">Growth</dt>
                  <dd className="mt-1">{row[2]}</dd>
                </div>
                <div>
                  <dt className="text-[var(--il-muted)]">Enterprise</dt>
                  <dd className="mt-1">{row[3]}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <div className="mt-8 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--il-line)]">
                <th className="py-3 pr-4 font-medium">Feature</th>
                <th className="py-3 pr-4 font-medium">Starter</th>
                <th className="py-3 pr-4 font-medium">Growth</th>
                <th className="py-3 font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row[0]} className="border-b border-[var(--il-line)]">
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className="py-3 pr-4 text-[var(--il-body)]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </LandingBand>

      <FaqSection items={pricingFaqs} kicker="FAQ" title="Pricing questions, answered plainly." />
    </MarketingShell>
  );
}
