import type { Metadata } from "next";
import { LandingPage } from "@/components/landing/landing-page";
import { landingFaqs } from "@/data/landing/home";
import "./landing.css";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: landingFaqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export const metadata: Metadata = {
  title: "Indigo | Open your store in Nepal",
  description:
    "Open your store, design your storefront, and take eSewa, Khalti, FonePay, cash on delivery, and Stripe payments — without writing code.",
  openGraph: {
    title: "Indigo | Open your store in Nepal",
    description:
      "A visual storefront editor, live catalog, and local payments for Nepali shop owners.",
    siteName: "Indigo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Indigo | Open your store in Nepal",
    description:
      "A visual storefront editor, live catalog, and local payments for Nepali shop owners.",
  },
};

export default function HomePage() {
  return (
    <>
      <LandingPage />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Indigo",
            url: "https://indigo.example.com",
            description:
              "E-commerce platform for Nepal with a visual storefront editor, live catalog, and local payments.",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
