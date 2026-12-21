import React from "react";
import Link from "next/link";
import { SITE } from "@/data/site";
import { SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer className="border-t border-stone-border bg-ivory-soft">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-ink"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-stone-strong bg-ivory-card font-serif text-sm font-medium text-ink">
                R
              </span>
              <span className="font-serif text-2xl font-medium tracking-tight text-ink">
                {SITE.brand}
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              {SITE.tagline}
            </p>
            <div className="mt-6 rounded-xl border border-stone-border bg-ivory-card p-4 text-xs leading-relaxed text-ink-muted">
              <p className="font-medium text-ink">{SITE.legalEntity}</p>
              <address className="mt-2 not-italic">
                {SITE.address.line1}, {SITE.address.line2}
                <br />
                {SITE.address.cityStateZip}, {SITE.address.country}
              </address>
              <p className="mt-1.5 text-ink-subtle">{SITE.address.note}</p>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-ink-muted transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services/" className="text-ink-muted transition-colors hover:text-ink">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries/" className="text-ink-muted transition-colors hover:text-ink">
                  Industries and use cases
                </Link>
              </li>
              <li>
                <Link href="/approach/" className="text-ink-muted transition-colors hover:text-ink">
                  Our approach
                </Link>
              </li>
              <li>
                <Link href="/work/" className="text-ink-muted transition-colors hover:text-ink">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/insights/" className="text-ink-muted transition-colors hover:text-ink">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about/" className="text-ink-muted transition-colors hover:text-ink">
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="text-ink-muted transition-colors hover:text-ink"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-medium uppercase tracking-wider text-ink-subtle">
              Contact &amp; Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/contact/"
                  className="font-medium text-terracotta transition-colors hover:text-terracotta-hover"
                >
                  Map a customer journey &rarr;
                </Link>
              </li>
              <li>
                <Link href="/faqs/" className="text-ink-muted transition-colors hover:text-ink">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/legal/" className="text-ink-muted transition-colors hover:text-ink">
                  Privacy and legal notice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-stone-border pt-6 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Resolv. A brand of Nxtfluencez LLC.
          </p>
          <a
            href="#top"
            className="font-mono uppercase tracking-wider text-ink-muted transition-colors hover:text-ink"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
