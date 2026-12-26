"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { landingNavItems } from "@/data/landing/home";
import { LandingThemeToggle } from "./theme-toggle";

function NavAnchor({
  href,
  children,
  onClick,
  className,
}: {
  href: string;
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}) {
  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <a href={href} onClick={onClick} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

export function LandingHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <header className="il-header sticky top-0 z-40">
      <div className="il-shell">
        <div className="flex items-center justify-between gap-3 px-3 py-3 md:px-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-md bg-[var(--il-ink)] text-[11px] font-semibold text-[var(--il-bg)]">
              In
            </span>
            <span className="text-sm font-semibold tracking-tight">Indigo</span>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {landingNavItems.map((item) => (
              <NavAnchor key={item.link} href={item.link} className="text-sm text-[var(--il-body)] hover:text-[var(--il-ink)]">
                {item.name}
              </NavAnchor>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <LandingThemeToggle />
            <a href="/login" className="text-sm font-medium">
              Sign in
            </a>
            <a href="/signup" className="il-btn il-btn-primary min-h-9 px-3 text-sm">
              Start store
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <a href="/login" className="text-sm font-medium">
              Sign in
            </a>
            <a href="/signup" className="il-btn il-btn-primary min-h-8 px-2.5 text-xs">
              Start store
            </a>
            <LandingThemeToggle />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-[var(--il-line)]"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-[var(--il-line)] px-3 py-4 lg:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              {landingNavItems.map((item) => (
                <NavAnchor key={item.link} href={item.link} className="text-base" onClick={() => setOpen(false)}>
                  {item.name}
                </NavAnchor>
              ))}
              <NavAnchor href="/#editor" onClick={() => setOpen(false)}>
                Editor
              </NavAnchor>
              <NavAnchor href="/#payments" onClick={() => setOpen(false)}>
                Payments
              </NavAnchor>
              <NavAnchor href="/#how-it-works" onClick={() => setOpen(false)}>
                How it works
              </NavAnchor>
              <a href="/login" className="il-btn il-btn-ghost mt-2" onClick={() => setOpen(false)}>
                Sign in
              </a>
              <a href="/signup" className="il-btn il-btn-primary" onClick={() => setOpen(false)}>
                Start store
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
