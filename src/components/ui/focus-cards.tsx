"use client";

import React, { useState } from "react";
import { cn } from "@/shared/utils";

export type FocusCardItem = {
  title: string;
  category?: string;
  src?: string;
  preview?: React.ReactNode;
};

export const Card = React.memo(
  ({
    card,
    index,
    hovered,
    setHovered,
  }: {
    card: FocusCardItem;
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
  }) => (
    <div
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      className={cn(
        "flex w-full flex-col gap-3 transition-[opacity,transform] duration-300 ease-out",
        hovered !== null && hovered !== index && "md:scale-[0.98] md:opacity-70",
      )}
    >
      <div className="relative h-[26rem] overflow-hidden rounded-2xl bg-neutral-900 md:h-96">
        {card.preview ? (
          <div className="absolute inset-0">{card.preview}</div>
        ) : card.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={card.src}
            alt={card.title}
            className="absolute inset-0 size-full object-cover"
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-1 px-1">
        {card.category ? (
          <p className="text-xs font-medium tracking-wide text-indigo-200 uppercase">
            {card.category}
          </p>
        ) : null}
        <div className="text-xl font-medium text-white md:text-2xl">{card.title}</div>
      </div>
    </div>
  ),
);

Card.displayName = "Card";

export function FocusCards({ cards }: { cards: FocusCardItem[] }) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 md:px-2">
      {cards.map((card, index) => (
        <Card
          key={card.title}
          card={card}
          index={index}
          hovered={hovered}
          setHovered={setHovered}
        />
      ))}
    </div>
  );
}
