"use client";

import { useState } from "react";
import {
  Eye,
  LayoutGrid,
  Monitor,
  Palette,
  Redo2,
  Smartphone,
  Tablet,
  Undo2,
} from "lucide-react";
import { cn } from "@/shared/utils";
import { ProductPhoto } from "./product-photo";

const features = [
  { id: "visual", title: "Visual editor", body: "See changes instantly.", icon: Eye },
  { id: "sections", title: "Sections & blocks", body: "Fully flexible layout.", icon: LayoutGrid },
  { id: "theme", title: "Theme customizer", body: "Colors, typography, and more.", icon: Palette },
  { id: "mobile", title: "Mobile first", body: "Built for every device.", icon: Smartphone },
] as const;

const ratios = ["2:3", "1:1", "4:3"] as const;
const spacings = ["Compact", "Medium", "Roomy"] as const;

export function EditorShowcase() {
  const [feature, setFeature] = useState<(typeof features)[number]["id"]>("visual");
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "phone">("desktop");
  const [ratio, setRatio] = useState<(typeof ratios)[number]>("2:3");
  const [caption, setCaption] = useState(true);
  const [spacing, setSpacing] = useState<(typeof spacings)[number]>("Medium");
  const [published, setPublished] = useState(false);

  const gap = spacing === "Compact" ? "gap-2" : spacing === "Roomy" ? "gap-6" : "gap-4";
  const pad = spacing === "Compact" ? "p-3" : spacing === "Roomy" ? "p-6" : "p-4";
  const aspect = ratio === "2:3" ? "aspect-[2/3]" : ratio === "1:1" ? "aspect-square" : "aspect-[4/3]";
  const width = viewport === "phone" ? "max-w-[240px]" : viewport === "tablet" ? "max-w-[360px]" : "max-w-none";

  return (
    <div className="grid items-stretch gap-8 lg:grid-cols-[0.78fr_1.22fr]">
      <div className="il-reveal flex flex-col justify-center">
        <p className="text-sm text-[#a5b4fc]">Built for Nepal. Designed for conversion.</p>
        <h2 className="mt-3 text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-white">
          A storefront editor that respects your craft.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-6 text-white/70">
          Drag, drop, and design with purpose. No code. No complexity. Your brand, beautifully built.
        </p>
        <a href="/features" className="mt-4 inline-flex items-center gap-2 text-sm text-[#a5b4fc]">
          Explore the editor →
        </a>
        <div className="mt-8 flex flex-col gap-2">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFeature(item.id);
                  if (item.id === "mobile") setViewport("phone");
                  if (item.id === "visual") setViewport("desktop");
                }}
                className={cn(
                  "flex items-start gap-3 rounded-xl px-3 py-3 text-left",
                  feature === item.id ? "bg-white/8" : "hover:bg-white/5",
                )}
              >
                <Icon className="mt-0.5 size-4 shrink-0 text-white/70" />
                <span>
                  <span className="block text-sm font-medium text-white">{item.title}</span>
                  <span className="mt-1 block text-xs text-white/60">{item.body}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="il-reveal overflow-hidden rounded-xl border border-white/10 bg-[#14151a] text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-3 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-white/55">← Back to products</span>
            <span className="font-medium">Indigo</span>
            <button type="button" className="rounded-md p-1 text-white/60" aria-label="Undo">
              <Undo2 className="size-3.5" />
            </button>
            <button type="button" className="rounded-md p-1 text-white/60" aria-label="Redo">
              <Redo2 className="size-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-1">
            {(
              [
                ["desktop", Monitor],
                ["tablet", Tablet],
                ["phone", Smartphone],
              ] as const
            ).map(([id, Icon]) => (
              <button
                key={id}
                type="button"
                aria-label={id}
                onClick={() => setViewport(id)}
                className={cn("rounded-md p-1.5", viewport === id ? "bg-white/10 text-white" : "text-white/50")}
              >
                <Icon className="size-3.5" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPublished(true)}
            className="rounded-lg bg-[#4F46E5] px-3 py-1.5 text-xs font-medium text-white"
          >
            {published ? "Published" : "Publish"}
          </button>
        </div>

        <div className="grid lg:grid-cols-[52px_1fr_168px]">
          <aside className="hidden flex-col items-center gap-3 border-r border-white/10 py-4 text-white/45 lg:flex">
            <LayoutGrid className="size-4" />
            <span className="size-4 rounded-sm border border-white/20" />
            <span className="size-4 rounded-full border border-white/20" />
          </aside>

          <div className={cn("bg-[#f7f6f3] text-neutral-900", pad)}>
            <div className={cn("mx-auto overflow-hidden rounded-xl border border-black/8 bg-white", width, gap)}>
              {feature === "sections" ? (
                <div className={cn("flex flex-col", gap, pad)}>
                  {["Hero banner", "Product details", "Maker story"].map((section) => (
                    <div key={section} className="rounded-lg border border-black/8 px-3 py-2 text-sm">
                      {section}
                    </div>
                  ))}
                </div>
              ) : feature === "theme" ? (
                <div className={cn("flex flex-col", gap, pad)}>
                  <p className="text-sm font-medium">Theme</p>
                  <div className="flex gap-2">
                    {["#f7f3ea", "#eef0ff", "#161616"].map((color) => (
                      <span key={color} className="size-8 rounded-lg border border-black/10" style={{ background: color }} />
                    ))}
                  </div>
                  <p className="text-xs text-neutral-500">Heading · Inter Tight</p>
                </div>
              ) : (
                <div className={cn("grid", viewport === "desktop" ? "grid-cols-[0.9fr_1.1fr]" : "grid-cols-1", gap, pad)}>
                  <div>
                    <ProductPhoto
                      src="/images/landing/product-pashmina.jpg"
                      alt="Indigo Pashmina Shawl"
                      className={cn(aspect, "w-full")}
                      sizes="240px"
                    />
                    {caption ? <p className="mt-2 text-[11px] text-neutral-500">Handwoven in Nepal</p> : null}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Indigo Pashmina Shawl</p>
                    <p className="mt-1 text-sm">Rs. 4,950</p>
                    <p className="mt-1 text-[11px] text-neutral-500">Inclusive of all taxes</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="rounded-lg border border-black/10 px-2 py-1 text-xs">1</span>
                      <span className="rounded-lg bg-[#4F46E5] px-3 py-1.5 text-xs font-medium text-white">Add to cart</span>
                    </div>
                    <p className="mt-4 text-xs leading-5 text-neutral-600">
                      Soft. Warm. Timeless. Made from 100% Mongolian Pashmina.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <aside className="border-t border-white/10 p-3 lg:border-t-0 lg:border-l">
            <p className="text-xs font-medium">Inspector</p>
            <p className="mt-3 text-[11px] text-white/50">Block</p>
            <p className="text-xs">Product image</p>

            <label className="mt-4 block text-[11px] text-white/60">
              Image ratio
              <select
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#0f1014] px-2 py-1.5 text-xs text-white"
                value={ratio}
                onChange={(event) => setRatio(event.target.value as (typeof ratios)[number])}
              >
                {ratios.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-[11px] text-white/60">Show caption</span>
              <button
                type="button"
                role="switch"
                aria-checked={caption}
                aria-label="Show caption"
                onClick={() => setCaption((value) => !value)}
                className={cn("relative h-5 w-9 rounded-full", caption ? "bg-[#4F46E5]" : "bg-white/15")}
              >
                <span className={cn("absolute top-0.5 size-4 rounded-full bg-white transition-[left]", caption ? "left-4" : "left-0.5")} />
              </button>
            </div>

            <label className="mt-4 block text-[11px] text-white/60">
              Spacing
              <select
                className="mt-1 w-full rounded-lg border border-white/10 bg-[#0f1014] px-2 py-1.5 text-xs text-white"
                value={spacing}
                onChange={(event) => setSpacing(event.target.value as (typeof spacings)[number])}
              >
                {spacings.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </aside>
        </div>
      </div>
    </div>
  );
}
