import { LandingBand } from "./band";
import { CheckoutShowcase } from "./checkout-showcase";

export function PaymentsSection() {
  return (
    <LandingBand id="payments">
      <CheckoutShowcase />
    </LandingBand>
  );
}
