import Link from "next/link";
import { landingFooterColumns } from "@/data/landing/home";
import { LandingThemeToggle } from "./theme-toggle";

export function LandingFooter() {
  return (
    <footer className="il-band">
      <span className="il-band-line" aria-hidden />
      <span className="il-plus il-plus-tl" aria-hidden />
      <span className="il-plus il-plus-tr" aria-hidden />
      <div className="il-shell il-section">
        <div className="grid gap-10 md:grid-cols-[1.2fr_2fr]">
          <div className="il-reveal">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              Indigo
            </Link>
            <p className="il-copy mt-3 max-w-sm text-sm">
              A commerce platform for Nepali shop owners: visual storefronts, live catalogs, and local payments.
            </p>
            <div className="mt-5">
              <LandingThemeToggle />
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {landingFooterColumns.map((column) => (
              <div key={column.title} className="il-reveal">
                <p className="text-sm font-medium">{column.title}</p>
                <ul className="mt-3 flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      {link.href.startsWith("/#") ? (
                        <a href={link.href} className="text-sm text-[var(--il-body)] hover:text-[var(--il-ink)]">
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="text-sm text-[var(--il-body)] hover:text-[var(--il-ink)]">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-10 text-sm text-[var(--il-muted)]">© 2026 Indigo. Built for Nepal.</p>
      </div>
    </footer>
  );
}
