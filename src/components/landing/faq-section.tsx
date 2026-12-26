"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { LandingFaqItem } from "@/data/landing/home";
import { LandingBand } from "./band";

export function FaqSection({
  items,
  kicker = "06 / FAQ",
  title = "Questions shop owners ask first.",
}: {
  items: LandingFaqItem[];
  kicker?: string;
  title?: string;
}) {
  return (
    <LandingBand id="faq">
      <div className="il-reveal max-w-3xl">
        <p className="il-kicker">{kicker}</p>
        <h2 className="il-heading mt-4">{title}</h2>
        <Accordion type="single" collapsible className="mt-8">
          {items.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-[var(--il-line)]">
              <AccordionTrigger className="text-left text-base hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-6 text-[var(--il-body)]">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </LandingBand>
  );
}
