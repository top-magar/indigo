import { LandingBand } from "./band";
import { PaymentLogoStrip } from "./payment-logos";
import { PaymentSwitcher } from "./previews";

export function PaymentsSection() {
  return (
    <LandingBand id="payments">
      <div className="il-reveal max-w-2xl">
        <p className="il-kicker">03 / Payments</p>
        <h2 className="il-heading mt-4">Take the payments Nepali customers already trust.</h2>
        <p className="il-copy mt-4">
          Switch the checkout between eSewa, Khalti, FonePay, cash on delivery, and Stripe. Amounts stay in Rs. so the shop and the customer see the same total.
        </p>
      </div>
      <div className="il-reveal mt-10">
        <PaymentSwitcher />
      </div>
      <div className="il-reveal">
        <PaymentLogoStrip />
      </div>
    </LandingBand>
  );
}
