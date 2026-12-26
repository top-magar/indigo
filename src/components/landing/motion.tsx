"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MarketingMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const heroBits = gsap.utils.toArray<HTMLElement>(".il-hero-copy > *");
        const heroPreview = root.current?.querySelector(".il-hero-preview");

        if (heroBits.length) {
          gsap.from(heroBits, {
            y: 16,
            autoAlpha: 0,
            duration: 0.55,
            stagger: 0.07,
            ease: "power2.out",
          });
        }

        if (heroPreview) {
          gsap.from(heroPreview, {
            y: 20,
            autoAlpha: 0,
            duration: 0.65,
            delay: 0.12,
            ease: "power2.out",
          });
        }

        gsap.utils.toArray<HTMLElement>(".il-band").forEach((band) => {
          const line = band.querySelector(".il-band-line");
          const reveals = band.querySelectorAll(".il-reveal");
          const timeline = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: band,
              start: "top 84%",
              once: true,
            },
          });

          if (line) {
            timeline.fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.5, transformOrigin: "left center" },
            );
          }

          if (reveals.length) {
            timeline.from(
              reveals,
              {
                y: 18,
                autoAlpha: 0,
                duration: 0.5,
                stagger: 0.06,
              },
              line ? "-=0.28" : 0,
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="indigo-landing">
      {children}
    </div>
  );
}
