import type { ReactNode } from "react";
import { cn } from "@/shared/utils";

export function LandingBand({
  id,
  children,
  className,
  invert = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  invert?: boolean;
}) {
  return (
    <section id={id} className={cn("il-band", invert && "il-band-invert", className)}>
      <span className="il-band-line" aria-hidden />
      <span className="il-plus il-plus-tl" aria-hidden />
      <span className="il-plus il-plus-tr" aria-hidden />
      <div className="il-shell il-section">{children}</div>
    </section>
  );
}
