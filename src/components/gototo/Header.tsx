"use client";

import { useState } from "react";

const NAV_LINKS = ["How it works", "Transparency", "Fees", "FAQ"];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative border-b border-border-subtle px-4 py-4 sm:px-8 lg:px-20">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect x="4" y="10" width="20" height="12" rx="2" stroke="#D9A927" strokeWidth="2" />
            <path d="M9 10 L11 5 H17 L19 10" stroke="#D9A927" strokeWidth="2" strokeLinejoin="round" />
            <path d="M10.5 16 H17.5" stroke="#D9A927" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div className="font-display text-xl font-bold tracking-wide text-cream">GOTOTO</div>
        </div>

        <nav className="hidden items-center gap-9 text-[15px] font-medium text-muted lg:flex">
          {NAV_LINKS.map((link) => (
            <a key={link} href="#" className="text-muted hover:text-cream">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border-subtle text-cream lg:hidden"
          >
            {isMenuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 5 L19 19 M19 5 L5 19"
                  stroke="#EDE8DD"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6 H20 M4 12 H20 M4 18 H20"
                  stroke="#EDE8DD"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>

          <a
            href="#"
            className="flex h-10 items-center rounded-md bg-gold px-4 text-sm font-semibold text-ink transition-colors hover:bg-gold-light sm:h-11 sm:px-6 sm:text-[15px]"
          >
            Get started
          </a>
        </div>
      </div>

      {isMenuOpen && (
        <nav className="absolute inset-x-0 top-full z-10 flex flex-col gap-1 border-b border-border-subtle bg-ink px-4 py-4 sm:px-8 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setIsMenuOpen(false)}
              className="rounded-md px-2 py-2.5 text-[15px] font-medium text-muted hover:text-cream"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
