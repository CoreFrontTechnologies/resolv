"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-border bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-ink transition-opacity hover:opacity-80"
          aria-label="Resolv Home"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-strong bg-ivory-card font-serif text-sm font-medium text-ink">
            R
          </span>
          <span className="font-serif text-2xl font-medium tracking-tight text-ink">
            {SITE.brand}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {SITE.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-stone-warm font-medium text-ink"
                    : "text-ink-muted hover:bg-ivory-soft hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            href={SITE.primaryCta.href}
            className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-hover"
          >
            {SITE.primaryCta.label}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-stone-strong bg-ivory-card p-2 text-ink transition-colors hover:bg-stone-warm lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[61px] bottom-0 z-40 overflow-y-auto border-t border-stone-border bg-ivory px-4 py-6 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <Link
              href="/"
              className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                pathname === "/"
                  ? "bg-stone-warm text-ink"
                  : "text-ink-muted hover:bg-ivory-soft hover:text-ink"
              }`}
            >
              Home
            </Link>
            {SITE.navLinks.map((item) => {
              const isActive = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-stone-warm text-ink"
                      : "text-ink-muted hover:bg-ivory-soft hover:text-ink"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-40" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-stone-border pt-6">
            <Link
              href={SITE.primaryCta.href}
              className="flex w-full items-center justify-center rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
            >
              {SITE.primaryCta.label}
            </Link>
            <Link
              href={SITE.secondaryCta.href}
              className="mt-3 flex w-full items-center justify-center rounded-full border border-stone-strong bg-ivory-card px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
            >
              {SITE.secondaryCta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
