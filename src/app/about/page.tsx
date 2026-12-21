import type { Metadata } from "next";
import { Minus } from "lucide-react";
import { SITE } from "@/data/site";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Resolv: customer experience and lifecycle operations, legal operator details, and what Resolv does not claim.",
};

const NOT_CLAIMED = [
  "No measured reduction in support cost.",
  "No measured reduction in churn.",
  "No autonomous customer-support agent.",
  "No unattended inbox coverage.",
  "No claimed help-center deflection rate.",
  "No published client counts.",
  "No published revenue figures.",
  "No testimonials.",
  "No invented staff biographies.",
  "No invented founding year.",
  "No unsupported technology partnerships.",
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
            ABOUT
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
            About Resolv.
          </h1>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            <p>
              Resolv works on customer experience and lifecycle operations. The
              work starts by mapping the path a customer actually walks, then
              connects support conversations, help-center structure, supervised
              reply patterns, onboarding and lifecycle messages, and customer
              feedback to those stages.
            </p>
            <p>
              The aim is a clearer account of what customers experience, who owns
              each handoff, and which decisions remain open.
            </p>
            <p>
              Resolv does not present drafts as autonomous agents or targets as
              measured results. It produces practical artifacts a team can
              review, approve, and use.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-border bg-ivory-card py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
                BOUNDARIES &amp; ACCURACY
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-ink">
                What Resolv does not claim
              </h2>
              <ul className="mt-6 space-y-2.5 text-sm text-ink-muted">
                {NOT_CLAIMED.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="rounded-2xl border border-stone-border bg-ivory p-6">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                  LEGAL OPERATOR
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {SITE.legalEntity}
                </p>
                <div className="mt-5 border-t border-stone-border pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    COMPANY ADDRESS
                  </p>
                  <address className="mt-2 text-sm not-italic leading-relaxed text-ink-muted">
                    {SITE.address.line1}
                    <br />
                    {SITE.address.line2}
                    <br />
                    {SITE.address.cityStateZip}
                    <br />
                    {SITE.address.country}
                  </address>
                  <p className="mt-2 text-xs text-ink-subtle">
                    {SITE.address.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
