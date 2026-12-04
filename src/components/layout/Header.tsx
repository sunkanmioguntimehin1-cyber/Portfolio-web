"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/lib/data";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-pine/10 bg-cream/95 backdrop-blur">
      <nav className="container flex h-[72px] items-center justify-between gap-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="SuperSoft home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-pine font-display text-base font-bold text-lime">
            S
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-pine">
            {siteData.company.name}
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-foreground-muted sm:inline">
            / shipped
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {siteData.navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-pine text-lime"
                    : "text-foreground-secondary hover:bg-pine/5 hover:text-pine"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-pine shadow-[0_4px_16px_rgba(200,240,75,0.45)] transition hover:-translate-y-0.5 sm:block"
          >
            Let&apos;s Talk →
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-pine/15 bg-white lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            <span className="block h-0.5 w-5 bg-pine" />
            <span className="block h-0.5 w-5 bg-pine" />
            <span className="block h-0.5 w-5 bg-pine" />
          </button>
        </div>
      </nav>

      {isMobileMenuOpen && (
        <div className="border-t border-pine/10 bg-cream px-6 py-4 lg:hidden">
          {siteData.navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`block rounded-lg px-4 py-3 text-[15px] font-medium ${
                pathname === item.href ? "bg-pine text-lime" : "text-foreground-secondary"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-3 block rounded-full bg-lime px-5 py-3 text-center text-sm font-bold text-pine"
          >
            Let&apos;s Talk →
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
