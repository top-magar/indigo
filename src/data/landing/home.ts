export type LandingNavItem = {
  name: string;
  link: string;
};

export type LandingFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const landingNavItems: LandingNavItem[] = [
  { name: "Features", link: "/features" },
  { name: "Pricing", link: "/pricing" },
  { name: "Showcase", link: "/#showcase" },
];

export const landingFaqs: LandingFaqItem[] = [
  {
    id: "code",
    question: "Do I need a developer to open my store?",
    answer:
      "No. You name the shop, pick a starting layout, drag sections into place, and publish. Catalog, checkout, and payments are already connected.",
  },
  {
    id: "payments",
    question: "Which payments can my customers use?",
    answer:
      "Starter shops can take cash on delivery. Growth unlocks eSewa, Khalti, FonePay, and Stripe for international cards.",
  },
  {
    id: "catalog",
    question: "Will my product pages stay in sync with stock?",
    answer:
      "Yes. Storefront sections bind to your live catalog, so prices, photos, and availability update when you edit a product or receive an order.",
  },
  {
    id: "phone",
    question: "Can I update the shop from my phone?",
    answer:
      "You can review the storefront, edit content, reorder sections, and publish from a phone. Detailed layout work is more comfortable on a laptop.",
  },
  {
    id: "orders",
    question: "Where do I manage orders after someone buys?",
    answer:
      "Orders, inventory, and customer details live in the merchant dashboard. You can confirm payment, pack the order, and keep stock counts honest.",
  },
];

export const pricingFaqs: LandingFaqItem[] = [
  {
    id: "currency",
    question: "Are prices in Nepali rupees?",
    answer: "Yes. Plans are billed in NPR and shown as Rs. amounts so you can compare them with the rest of your shop costs.",
  },
  {
    id: "starter-pay",
    question: "What can Starter shops accept?",
    answer: "Starter includes the visual editor, catalog, and cash on delivery. Online wallets and cards unlock on Growth.",
  },
  {
    id: "growth",
    question: "What does Growth add?",
    answer:
      "Growth is Rs. 2,499 per month. It adds unlimited products, a custom domain, inventory tracking, and eSewa, Khalti, FonePay, and Stripe.",
  },
  {
    id: "switch",
    question: "Can I change plans later?",
    answer: "Yes. Start on Starter, then upgrade from the merchant billing settings when the shop needs online payments or a custom domain.",
  },
];

export const pricingPlans = [
  {
    id: "starter",
    name: "Starter",
    price: "Rs. 0",
    period: "forever",
    summary: "Open the shop, design the storefront, and take cash on delivery.",
    cta: { label: "Start free", href: "/signup" },
    features: [
      "Visual storefront editor",
      "Up to 100 products",
      "Cash on delivery checkout",
      "Indigo store address",
      "Order workspace",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    price: "Rs. 2,499",
    period: "per month",
    summary: "For shops ready to take wallets, cards, and a custom domain.",
    featured: true,
    cta: { label: "Start Growth", href: "/signup?plan=growth" },
    features: [
      "Unlimited products",
      "eSewa, Khalti, FonePay, and Stripe",
      "Custom domain",
      "Inventory tracking",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "talk to us",
    summary: "For multi-brand operations that need a tailored setup.",
    cta: { label: "Contact sales", href: "/coming-soon" },
    features: [
      "Everything in Growth",
      "Multi-store management",
      "Dedicated success manager",
      "Custom integrations",
      "Uptime SLA",
    ],
  },
] as const;

export const landingFooterColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Editor", href: "/#editor" },
      { label: "Payments", href: "/#payments" },
      { label: "Showcase", href: "/#showcase" },
    ],
  },
  {
    title: "Merchants",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Start store", href: "/signup" },
      { label: "Sign in", href: "/login" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Coming soon", href: "/coming-soon" },
    ],
  },
] as const;
