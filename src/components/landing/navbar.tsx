"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar,
  NavbarButton,
  NavBody,
  NavItems,
} from "@/components/ui/resizable-navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { landingNavItems, landingSearchItems } from "@/data/landing/home";

export function LandingNavbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return landingSearchItems;
    return landingSearchItems.filter(
      (item) =>
        item.label.toLowerCase().includes(value) ||
        item.hint.toLowerCase().includes(value),
    );
  }, [query]);

  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  return (
    <Navbar className="fixed inset-x-0 top-0">
      <NavBody className="border border-white/10 bg-[#0b0b12]/80">
        <Link href="/" className="relative z-20 flex items-center gap-2 px-2 py-1">
          <span className="flex size-7 items-center justify-center rounded-md bg-indigo-500 text-xs font-semibold text-white">
            In
          </span>
          <span className="text-sm font-semibold text-white">Indigo</span>
          <span className="hidden rounded-full border border-white/15 px-2 py-0.5 text-[10px] font-semibold tracking-[0.14em] text-zinc-200 uppercase xl:inline">
            Built for Nepal
          </span>
        </Link>
        <NavItems items={landingNavItems} className="text-zinc-200" />
        <div className="relative z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((value) => !value)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-zinc-200"
            aria-label="Search landing sections"
          >
            <Search className="size-4" />
          </button>
          <NavbarButton
            href="/login"
            variant="secondary"
            className="text-sm font-medium text-zinc-100"
          >
            Sign in
          </NavbarButton>
          <NavbarButton
            href="/signup"
            variant="primary"
            className="rounded-full bg-white text-sm font-semibold !text-black"
          >
            Start store
          </NavbarButton>
        </div>
      </NavBody>

      <MobileNav className="border border-white/10 bg-[#0b0b12]/90">
        <MobileNavHeader>
          <Link href="/" className="flex items-center gap-2 px-2 py-1">
            <span className="flex size-7 items-center justify-center rounded-md bg-indigo-500 text-xs font-semibold text-white">
              In
            </span>
            <span className="text-sm font-semibold text-white">Indigo</span>
          </Link>
          <div className="flex items-center gap-1.5">
            <Button asChild variant="ghost" size="sm" className="h-8 px-2 text-xs text-zinc-100">
              <a href="/login">Sign in</a>
            </Button>
            <Button asChild size="sm" className="h-8 rounded-full bg-white px-3 text-xs !text-black hover:bg-zinc-200">
              <a href="/signup">Start store</a>
            </Button>
            <MobileNavToggle isOpen={open} onClick={() => setOpen((value) => !value)} />
          </div>
        </MobileNavHeader>
        <MobileNavMenu isOpen={open} onClose={closeMenu} className="bg-[#101018] text-white">
          {landingNavItems.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={closeMenu}
              className="w-full py-1 text-base text-zinc-100"
            >
              {item.name}
            </a>
          ))}
          <a href="#publish" onClick={closeMenu} className="w-full py-1 text-base text-zinc-100">
            Publish
          </a>
          <a href="#how-it-works" onClick={closeMenu} className="w-full py-1 text-base text-zinc-100">
            How it works
          </a>
          <div className="mt-2 flex w-full flex-col gap-2">
            <Button asChild variant="outline" className="h-10 w-full border-white/15 bg-transparent text-white">
              <a href="/login" onClick={closeMenu}>
                Sign in
              </a>
            </Button>
            <Button asChild className="h-10 w-full rounded-full bg-white !text-black hover:bg-zinc-200">
              <a href="/signup" onClick={closeMenu}>
                Start store
              </a>
            </Button>
          </div>
        </MobileNavMenu>
      </MobileNav>

      {searchOpen ? (
        <div className="il-container relative z-50 mt-3 rounded-2xl border border-white/10 bg-[#101018] p-3 shadow-2xl">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search editor, payments, catalog…"
            aria-label="Search landing sections"
            className="h-10 border-white/10 bg-white/5 text-white"
          />
          <ul className="mt-2 flex flex-col">
            {results.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2 py-2 text-sm text-zinc-100 hover:bg-white/5"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-zinc-300">{item.hint}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </Navbar>
  );
}
