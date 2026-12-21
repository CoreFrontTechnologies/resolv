import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Customer experience work connected to the journey: journey mapping, support and resolution audits, help-center architecture, supervised draft replies, onboarding and lifecycle messages, and VoC analysis.",
};

const SCOPE_PRINCIPLES = [
  "Who it is for",
  "The problem being addressed",
  "What is included",
  "What is excluded",
  "What the client needs to supply",
  "Deliverables",
  "How progress is assessed",
];

export default function ServicesOverviewPage() {
  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
              SERVICES OVERVIEW
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              Customer experience work connected to the journey.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Each service starts with a defined customer stage, a clear scope,
              and outputs a team can review and use.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-stone-border bg-ivory-card p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              EVERY SERVICE SCOPE IDENTIFIES
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {SCOPE_PRINCIPLES.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm text-ink">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="rounded-3xl border border-stone-border bg-ivory-card p-6 sm:p-8 lg:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                      {service.eyebrow}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-ink-muted">
                      {service.description}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-ink-subtle">
                      <strong className="font-medium text-ink">Who it is for: </strong>
                      {service.whoItIsFor}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={`/services/${service.slug}/`}
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink/90"
                      >
                        <span>View {service.title.toLowerCase()}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-stone-border bg-ivory p-5 lg:col-span-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                      DEFAULT DELIVERABLES
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      {service.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-stone-border pt-3 text-xs text-ink-subtle">
                      <strong className="font-medium text-ink-muted">Not included: </strong>
                      {service.excluded[0]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
