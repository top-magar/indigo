const metrics = [
  { value: "Rs. checkout", label: "Prices stay in rupees from cart to receipt" },
  { value: "5 ways to pay", label: "eSewa, Khalti, FonePay, COD, and Stripe" },
  { value: "Same afternoon", label: "Open the shop, design, and publish" },
  { value: "Live catalog", label: "Stock and prices follow the dashboard" },
];

export function MetricsBar() {
  return (
    <section className="il-band">
      <span className="il-band-line" aria-hidden />
      <span className="il-plus il-plus-tl" aria-hidden />
      <span className="il-plus il-plus-tr" aria-hidden />
      <div className="il-shell">
        <div className="il-hairline-grid sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((item) => (
            <div key={item.value} className="il-reveal px-5 py-6">
              <p className="text-lg font-semibold tracking-tight">{item.value}</p>
              <p className="il-copy mt-2 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
