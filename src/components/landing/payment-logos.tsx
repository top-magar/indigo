import { cn } from "@/shared/utils";

export type PaymentLogoId = "esewa" | "khalti" | "fonepay" | "stripe" | "cod";

const labels: Record<PaymentLogoId, string> = {
  esewa: "eSewa",
  khalti: "Khalti",
  fonepay: "FonePay",
  stripe: "Stripe",
  cod: "Cash on delivery",
};

export function PaymentLogo({
  id,
  className,
}: {
  id: PaymentLogoId;
  className?: string;
}) {
  if (id === "cod") {
    return (
      <span className={cn("text-sm font-medium tracking-tight", className)}>
        Cash on delivery
      </span>
    );
  }

  if (id === "stripe") {
    return (
      // Official Stripe wordmark. Light mode keeps the blurple fill; dark mode inverts it to white.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/logos/stripe.svg"
        alt={labels.stripe}
        width={72}
        height={30}
        className={cn("il-logo il-stripe-logo", className)}
      />
    );
  }

  if (id === "khalti") {
    return (
      <span className={cn("il-khalti-plate", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logos/khalti.png"
          alt={labels.khalti}
          width={92}
          height={36}
          className="il-logo il-khalti-logo"
        />
      </span>
    );
  }

  const light = id === "esewa" ? "/logos/esewa-black.png" : "/logos/fonepay.png";
  const dark = id === "esewa" ? "/logos/esewa-white.png" : "/logos/fonepay-white.png";

  return (
    <span className={cn("il-logo-swap", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light} alt={labels[id]} width={96} height={28} className="il-logo il-logo-light" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark} alt="" width={96} height={28} className="il-logo il-logo-dark" aria-hidden />
    </span>
  );
}

export function PaymentLogoStrip() {
  const ids: PaymentLogoId[] = ["esewa", "khalti", "fonepay", "cod", "stripe"];

  return (
    <div className="il-hairline-grid mt-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
      {ids.map((id) => (
        <div key={id} className="flex min-h-20 items-center justify-center px-4 py-5">
          <PaymentLogo id={id} />
        </div>
      ))}
    </div>
  );
}
