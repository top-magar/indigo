import { PaymentLogo } from "./payment-logos";

const ids = ["esewa", "khalti", "fonepay", "stripe"] as const;

export function PaymentTrustStrip() {
  return (
    <section className="il-band">
      <span className="il-band-line" aria-hidden />
      <span className="il-plus il-plus-tl" aria-hidden />
      <span className="il-plus il-plus-tr" aria-hidden />
      <div className="il-shell">
        <div className="il-reveal flex flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:gap-8">
          <p className="max-w-[11rem] text-sm leading-5 text-[var(--il-body)]">Payments powered locally and globally</p>
          <div className="grid flex-1 grid-cols-2 border-t border-[var(--il-line)] md:grid-cols-4 md:border-t-0 md:border-l">
            {ids.map((id) => (
              <div key={id} className="flex min-h-16 items-center justify-center border-r border-b border-[var(--il-line)] px-4 py-4 md:border-b-0">
                <PaymentLogo id={id} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
