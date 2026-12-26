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
  { name: "Editor", link: "#editor" },
  { name: "Catalog", link: "#catalog" },
  { name: "Payments", link: "#payments" },
  { name: "Showcase", link: "#showcase" },
];

export const landingSearchItems = [
  { label: "Visual storefront editor", href: "#editor", hint: "Design pages" },
  { label: "Live catalog", href: "#catalog", hint: "Products and stock" },
  { label: "Local payments", href: "#payments", hint: "eSewa, Khalti, COD" },
  { label: "Storefront showcase", href: "#showcase", hint: "Example shops" },
  { label: "Publish your store", href: "#publish", hint: "Go live" },
  { label: "How it works", href: "#how-it-works", hint: "Five steps" },
  { label: "Start your store", href: "/signup", hint: "Create an account" },
  { label: "Sign in", href: "/login", hint: "Merchant login" },
] as const;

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
      "eSewa, Khalti, FonePay, and cash on delivery are built in for Nepal. Stripe is available when you also want to take international cards.",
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

export const landingFooterColumns = [
  {
    title: "Product",
    links: [
      { label: "Editor", href: "#editor" },
      { label: "Catalog", href: "#catalog" },
      { label: "Payments", href: "#payments" },
      { label: "Showcase", href: "#showcase" },
      { label: "Publish", href: "#publish" },
    ],
  },
  {
    title: "Merchants",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Start store", href: "/signup" },
      { label: "Sign in", href: "/login" },
      { label: "FAQ", href: "#faq" },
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
