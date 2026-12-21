import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBandProps {
  eyebrow?: string;
  headline?: string;
  copy?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CtaBand({
  eyebrow = "NEXT STEP",
  headline = "Make the customer journey easier to explain.",
  copy = "Tell us the journey you want mapped, the support channel you already run, and the decision you need to make.",
  primaryLabel = "Map a customer journey",
  primaryHref = "/contact/",
  secondaryLabel = "See an illustrative scenario",
  secondaryHref = "/work/",
}: CtaBandProps) {
  return (
    <section className="border-t border-stone-border bg-ivory py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-ink-panelBorder bg-ink-panel px-6 py-12 text-ivory shadow-sm sm:px-12 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta-soft/80">
                {eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-ivory sm:text-4xl lg:text-5xl">
                {headline}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-warm/80 sm:text-lg">
                {copy}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href={primaryHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center justify-center rounded-full border border-ink-panelBorder bg-transparent px-6 py-3 text-sm font-medium text-ivory/90 transition-colors hover:border-ivory/40 hover:text-white"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
