"use client";

import Link from "next/link";
import {
  Boxes,
  CreditCard,
  LayoutTemplate,
  Package,
  ShoppingBag,
  Store,
} from "lucide-react";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { FocusCards } from "@/components/ui/focus-cards";
import { Spotlight } from "@/components/ui/spotlight";
import { Timeline } from "@/components/ui/timeline";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { landingFaqs, landingFooterColumns } from "@/data/landing/home";
import { LandingNavbar } from "./navbar";
import {
  CatalogPreview,
  EditorPreview,
  OrdersPreview,
  PaymentsPreview,
  StorefrontPreview,
} from "./previews";

const timeline = [
  {
    title: "Open",
    content: (
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
          Create your shop in minutes. Name it, choose Nepal as your market, and Indigo prepares the catalog, checkout, and dashboard for you.
        </p>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">
          Store name · Kathmandu Craft
          <br />
          Currency · NPR
          <br />
          Market · Nepal
        </div>
      </div>
    ),
  },
  {
    title: "Design",
    content: (
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
          Drag sections onto the page, edit the words your customers will read, and preview the storefront before anyone else sees it.
        </p>
        <EditorPreview />
      </div>
    ),
  },
  {
    title: "Sell",
    content: (
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
          Add products once. The shop, cart, and checkout stay tied to live prices and stock, then customers pay with eSewa, Khalti, FonePay, cash on delivery, or Stripe.
        </p>
        <PaymentsPreview />
      </div>
    ),
  },
  {
    title: "Publish",
    content: (
      <div className="flex flex-col gap-3">
        <p className="text-sm leading-relaxed text-zinc-300 md:text-base">
          When the pages look right, publish. Your storefront goes live on your Indigo address, ready for the first order.
        </p>
        <div className="rounded-2xl border border-white/10 bg-indigo-500/10 p-4 text-sm text-zinc-100">
          yourstore.indigo.com.np is ready. Share it on Facebook, Instagram, or Viber and start taking orders this afternoon.
        </div>
      </div>
    ),
  },
];

export function LandingPage() {
  return (
    <div className="indigo-landing dark relative">
      <LandingNavbar />
      <main id="main-content">
        <section className="relative overflow-hidden pt-28 pb-16 md:pt-36">
          <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#818cf8" />
          <div className="il-container relative z-10 flex flex-col items-center text-center">
            <p className="il-eyebrow">
              <span className="size-1.5 rounded-full bg-indigo-400" aria-hidden />
              Commerce, made for Nepal
            </p>
            <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.05em] text-white md:text-6xl">
              Open your store, design your storefront, take payments — without ever writing code.
            </h1>
            <p className="il-muted mt-5 max-w-2xl text-base leading-7 md:text-lg">
              eSewa, Khalti, FonePay, cash on delivery, and Stripe are already wired in. So is everything else a shop needs — catalog, orders, stock, discounts, reviews, and a page builder you can actually finish a storefront in.
            </p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <Button asChild className="h-11 rounded-full bg-indigo-500 px-6 text-sm text-white hover:bg-indigo-400">
                <a href="/signup">Start your store</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-white/15 bg-transparent px-6 text-sm text-white hover:bg-white/5"
              >
                <a href="#how-it-works">See how it works</a>
              </Button>
            </div>
          </div>
          <div className="il-container relative z-10 mt-14">
            <EditorPreview />
          </div>
        </section>

        <section id="how-it-works" className="il-section">
          <div className="il-container">
            <p className="il-eyebrow">How it works</p>
            <h2 className="il-heading mt-4 max-w-2xl text-white">
              From an empty shop name to a live storefront.
            </h2>
            <p className="il-muted mt-3 max-w-2xl text-base leading-7">
              Four clear steps for shop owners. No repository, no SQL, no waiting on a developer to change a banner.
            </p>
          </div>
          <Timeline data={timeline} />
        </section>

        <section id="editor" className="il-section">
          <div className="il-container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="il-eyebrow">Editor</p>
              <h2 className="il-heading mt-4 text-white">Design the shop your customers will actually browse.</h2>
              <p className="il-muted mt-4 text-base leading-7">
                Move a hero, drop in a product grid, and bind it to your catalog. The editor is a shop tool: sections, pages, and a publish button — not a coding surface.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-sm text-zinc-200">
                <li>Start from a layout, then make it yours.</li>
                <li>Keep header, footer, and pages consistent.</li>
                <li>Preview on phone and desktop before you publish.</li>
              </ul>
            </div>
            <EditorPreview />
          </div>
        </section>

        <section id="catalog" className="il-section">
          <div className="il-container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <CatalogPreview />
            <div>
              <p className="il-eyebrow">Catalog</p>
              <h2 className="il-heading mt-4 text-white">Products, prices, and stock stay live on the storefront.</h2>
              <p className="il-muted mt-4 text-base leading-7">
                Add a pashmina, change the price in rupees, and the product grid updates. When an order lands, inventory moves with it so you are not selling what you no longer have.
              </p>
            </div>
          </div>
        </section>

        <section id="payments" className="il-section">
          <div className="il-container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="il-eyebrow">Payments</p>
              <h2 className="il-heading mt-4 text-white">Take the payments Nepali customers already trust.</h2>
              <p className="il-muted mt-4 text-base leading-7">
                Turn on eSewa, Khalti, FonePay, and cash on delivery from the merchant dashboard. Add Stripe when a buyer wants to pay by card from abroad.
              </p>
            </div>
            <PaymentsPreview />
          </div>
        </section>

        <section className="il-section">
          <div className="il-container">
            <p className="il-eyebrow">The shop, in one place</p>
            <h2 className="il-heading mt-4 max-w-3xl text-white">
              Everything a Nepali shop owner needs after the first sale.
            </h2>
            <BentoGrid className="mt-10 max-w-none md:auto-rows-[minmax(16rem,auto)]">
              <BentoGridItem
                className="border-white/10 bg-[#12121a] md:col-span-2"
                title="Visual storefront editor"
                description="Compose pages from sections and publish when the shop looks right."
                header={<EditorPreview />}
                icon={<LayoutTemplate className="size-4 text-indigo-300" />}
              />
              <BentoGridItem
                className="border-white/10 bg-[#12121a]"
                title="Live catalog bindings"
                description="Product grids read from the same catalog you edit in the dashboard."
                header={<CatalogPreview />}
                icon={<ShoppingBag className="size-4 text-indigo-300" />}
              />
              <BentoGridItem
                className="border-white/10 bg-[#12121a]"
                title="Local checkout"
                description="Wallets, QR, cash on delivery, and cards in one checkout."
                header={<PaymentsPreview compact />}
                icon={<CreditCard className="size-4 text-indigo-300" />}
              />
              <BentoGridItem
                className="border-white/10 bg-[#12121a]"
                title="Orders"
                description="See who paid, who chose cash on delivery, and what still needs packing."
                header={<OrdersPreview />}
                icon={<Package className="size-4 text-indigo-300" />}
              />
              <BentoGridItem
                className="border-white/10 bg-[#12121a]"
                title="Inventory"
                description="Keep counts honest with low-stock signals before a popular item disappears."
                header={
                  <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-200">
                    {[
                      ["Pashmina wrap", "18 in stock", "w-4/5", "bg-emerald-300"],
                      ["Lokta journal", "3 left", "w-1/4", "bg-amber-300"],
                      ["Brass diya", "11 in stock", "w-3/5", "bg-emerald-300"],
                    ].map(([name, stock, width, color]) => (
                      <div key={name}>
                        <div className="flex items-center justify-between gap-3">
                          <span>{name}</span>
                          <span className="text-xs text-zinc-300">{stock}</span>
                        </div>
                        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                          <div className={`h-full rounded-full ${color} ${width}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                }
                icon={<Boxes className="size-4 text-indigo-300" />}
              />
              <BentoGridItem
                className="border-white/10 bg-[#12121a] md:col-span-2"
                title="A storefront that feels local"
                description="Show rupee prices, delivery notes, and the payment names customers already know."
                header={
                  <StorefrontPreview
                    shop="Pokhara Threads"
                    city="Pokhara"
                    headline="Everyday wear, delivered across Nepal"
                    products={[
                      ["Cotton kurta", "Rs 2,400"],
                      ["Dhaka scarf", "Rs 1,150"],
                    ]}
                  />
                }
                icon={<Store className="size-4 text-indigo-300" />}
              />
            </BentoGrid>
          </div>
        </section>

        <section id="showcase" className="il-section">
          <div className="il-container">
            <p className="il-eyebrow">Showcase</p>
            <h2 className="il-heading mt-4 max-w-3xl text-white">
              Whatever you sell, the storefront can look composed.
            </h2>
            <p className="il-muted mt-3 max-w-2xl text-base leading-7">
              Demo shops for crafts, clothing, pantry goods, and homeware. The previews are rendered interfaces, so they stay sharp on every screen.
            </p>
            <div className="mt-10">
              <FocusCards
                cards={[
                  {
                    title: "Kathmandu Craft",
                    category: "Handmade goods",
                    preview: (
                      <StorefrontPreview
                        shop="Kathmandu Craft"
                        city="Kathmandu"
                        headline="Made in the valley"
                        products={[
                          ["Pashmina wrap", "Rs 4,800"],
                          ["Lokta journal", "Rs 1,250"],
                          ["Brass diya", "Rs 2,100"],
                          ["Singing bowl", "Rs 3,600"],
                        ]}
                      />
                    ),
                  },
                  {
                    title: "Pokhara Threads",
                    category: "Clothing",
                    preview: (
                      <StorefrontPreview
                        shop="Pokhara Threads"
                        city="Pokhara"
                        headline="Clothes for lake-city weather"
                        products={[
                          ["Cotton kurta", "Rs 2,400"],
                          ["Dhaka scarf", "Rs 1,150"],
                          ["Wool shawl", "Rs 3,200"],
                          ["Everyday tote", "Rs 1,650"],
                        ]}
                      />
                    ),
                  },
                  {
                    title: "Lalitpur Pantry",
                    category: "Food and gifts",
                    preview: (
                      <StorefrontPreview
                        shop="Lalitpur Pantry"
                        city="Lalitpur"
                        headline="Tea, spices, and festival boxes"
                        products={[
                          ["Ilam tea", "Rs 650"],
                          ["Timur pack", "Rs 280"],
                          ["Sel roti mix", "Rs 420"],
                          ["Gift hamper", "Rs 2,900"],
                        ]}
                      />
                    ),
                  },
                ]}
              />
            </div>
          </div>
        </section>

        <section id="publish" className="il-section">
          <div className="il-container rounded-[2rem] border border-white/10 bg-[#101018] px-6 py-12 text-center md:px-12">
            <p className="il-eyebrow mx-auto">Publish</p>
            <h2 className="il-heading mx-auto mt-4 max-w-3xl text-white">
              Your storefront is one afternoon away.
            </h2>
            <p className="il-muted mx-auto mt-4 max-w-2xl text-base leading-7">
              Open the shop, design the pages, connect payments, and publish. Then share the link with customers who already message you to order.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild className="h-11 rounded-full bg-white px-6 text-sm !text-black hover:bg-zinc-200">
                <a href="/signup">Start your store</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-white/15 bg-transparent px-6 text-sm text-white hover:bg-white/5"
              >
                <a href="/login">Sign in</a>
              </Button>
            </div>
          </div>
        </section>

        <section id="faq" className="il-section">
          <div className="il-container max-w-3xl">
            <p className="il-eyebrow">FAQ</p>
            <h2 className="il-heading mt-4 text-white">Questions shop owners ask first.</h2>
            <Accordion type="single" collapsible className="mt-8">
              {landingFaqs.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-white/10">
                  <AccordionTrigger className="text-left text-base text-white hover:no-underline">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-6 text-zinc-300">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="relative overflow-hidden py-24">
          <BackgroundBeams />
          <div className="il-container relative z-10 text-center">
            <h2 className="il-heading text-white">Ready to open the shop?</h2>
            <p className="il-muted mx-auto mt-4 max-w-xl text-base leading-7">
              Start free, design the storefront, and take the first eSewa, Khalti, or cash-on-delivery order without hiring a developer.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild className="h-11 rounded-full bg-indigo-500 px-6 text-sm text-white hover:bg-indigo-400">
                <a href="/signup">Start your store</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-white/15 bg-transparent px-6 text-sm text-white hover:bg-white/5"
              >
                <a href="#showcase">Browse showcase</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-12">
        <div className="il-container grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="text-lg font-semibold text-white">
              Indigo
            </Link>
            <p className="il-muted mt-3 max-w-sm text-sm leading-6">
              A commerce platform for Nepali shop owners: visual storefronts, live catalogs, and local payments.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {landingFooterColumns.map((column) => (
              <div key={column.title}>
                <p className="text-sm font-medium text-white">{column.title}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-zinc-300 hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="il-container mt-10">
          <Separator className="bg-white/10" />
          <p className="mt-6 text-sm text-zinc-400">© {new Date().getFullYear()} Indigo. Built for Nepal.</p>
        </div>
      </footer>
    </div>
  );
}
