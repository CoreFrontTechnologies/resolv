import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  ClipboardCheck,
  BookOpen,
  MessageSquareQuote,
  MailCheck,
  FileSearch,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import { JourneySpecimen } from "@/components/JourneySpecimen";
import { DisconnectDiagram } from "@/components/DisconnectDiagram";
import { SectionHeader } from "@/components/SectionHeader";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/data/services";

const BUYER_GROUPS = [
  {
    role: "Support leaders",
    tag: "QUEUE & TAXONOMY",
    copy: "You can see the queue, and you still cannot say which customer moment produced the contact. The work starts by naming that moment.",
  },
  {
    role: "Lifecycle marketers",
    tag: "TRIGGERS & STOP RULES",
    copy: "You are asked for a welcome series, a renewal note, and a save offer before anyone has agreed what stage those messages belong to.",
  },
  {
    role: "Product managers who own onboarding",
    tag: "FIRST-WEEK ALIGNMENT",
    copy: "The first week in the product and the first week in the inbox are different stories. The map is where those stories have to meet.",
  },
  {
    role: "Subscription operators",
    tag: "BILLING & CANCELLATION",
    copy: "Billing, how-to questions, and cancellation sit in one place. You need the stages separated before anyone rewrites the replies.",
  },
];

const SERVICE_ICONS = [
  Compass,
  ClipboardCheck,
  BookOpen,
  MessageSquareQuote,
  MailCheck,
  FileSearch,
];

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Name the journey",
    copy: "Write the stages, the owner of each handoff, and the questions the map is not ready to answer.",
  },
  {
    num: "02",
    title: "Read the work already happening",
    copy: "Review a sample of conversations, the current help center, and the messages already being sent against those stages.",
  },
  {
    num: "03",
    title: "Write the artifacts",
    copy: "Attach outlines, handoff rules, and message maps to the appropriate stages. A draft remains a draft until a person applies the rule.",
  },
  {
    num: "04",
    title: "Say what was not measured",
    copy: "Targets, if any, are labeled as targets. Support cost and churn are not reported as results of the work.",
  },
];

const DELIVERABLES = [
  "Journey map",
  "Stage definitions",
  "Sample-review note",
  "Contact taxonomy",
  "Help-center section map",
  "Article outline template",
  "Human handoff rules",
  "Reply pattern library",
  "Lifecycle message map",
  "Voice-of-customer theme note",
  "Sample limitations note",
];

const USE_CASES = [
  {
    title: "Subscription businesses",
    note: "Useful when joining, first use, billing, and cancellation are easy to blur. The illustrative example on the Work page uses this situation and is fictional.",
  },
  {
    title: "Software with a help center",
    note: "The help center and support queue need the same stage names. Resolv does not claim a tooling specialty or a deflection rate.",
  },
  {
    title: "Commerce after the purchase",
    note: "Delivery, returns, and replacement are customer journey stages. The work is the path and the messages, not a store build.",
  },
  {
    title: "Member and account services",
    note: "Accounts that renew, lapse, or need a person. The analysis can describe why people write. It does not claim a measured change in retention.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="border-b border-stone-border py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
                CUSTOMER EXPERIENCE &amp; LIFECYCLE
              </p>
              <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
                A customer journey your team can point to, stage by stage.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Resolv helps teams map the path a customer actually walks, review
                support and the help center, and write onboarding and lifecycle
                messages that a person still approves.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-terracotta-hover"
                >
                  <span>Map a customer journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/work/"
                  className="inline-flex items-center rounded-full border border-stone-strong bg-ivory-card px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
                >
                  See an illustrative scenario
                </Link>
              </div>

              <p className="mt-6 max-w-lg text-xs leading-relaxed text-ink-subtle">
                Resolv is a consultancy, not an autonomous support agent or
                retention guarantee. Every draft, handoff rule, and lifecycle
                message stays under human approval.
              </p>
            </div>

            <div className="lg:col-span-6">
              <JourneySpecimen />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO THE WORK IS BUILT AROUND */}
      <section className="border-b border-stone-border bg-ivory-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="INTENDED BUYERS"
              headline="The people responsible for different parts of one customer experience."
            />
            <span className="inline-flex w-fit rounded-full border border-stone-border bg-ivory px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              Intended buyer roles · Not client proof
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUYER_GROUPS.map((group) => (
              <div
                key={group.role}
                className="flex flex-col justify-between rounded-2xl border border-stone-border bg-ivory p-6"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
                    {group.tag}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-normal text-ink">
                    {group.role}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {group.copy}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE PROBLEM */}
      <section className="border-b border-stone-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="THE DISCONNECT"
            headline="The journey, the inbox, and the messages are three separate files."
            copy="A slide names awareness and purchase. The queue names billing and bugs. The email tool names a welcome drip. Customers experience one path, and the company cannot point to it."
          />

          <div className="mt-10">
            <DisconnectDiagram />
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="border-b border-stone-border bg-ivory-soft/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="SERVICES"
              headline="Connect the customer moments to the work around them."
              copy="Resolv brings journey mapping, support review, help-center structure, supervised replies, lifecycle messages, and customer feedback into one connected way of working."
            />
            <Link
              href="/services/"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-stone-strong bg-ivory-card px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? FileText;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}/`}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-border bg-ivory-card p-6 transition-all hover:-translate-y-0.5 hover:border-stone-strong hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-border bg-ivory text-ink transition-colors group-hover:border-terracotta/40 group-hover:bg-terracotta-soft/50">
                        <Icon className="h-4 w-4 text-terracotta" />
                      </span>
                      <span className="font-mono text-xs text-ink-subtle">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-normal text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 border-t border-stone-border pt-4 text-sm font-medium text-terracotta">
                    <span>Read scope and deliverables</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. THE RESOLV APPROACH */}
      <section className="border-b border-stone-border bg-ivory-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="THE RESOLV APPROACH"
              headline="Name the stage, then the artifact."
              copy="We write the journey in the language of the customer's task, then attach support review, help-center outlines, draft-reply rules, and lifecycle messages to those stages."
            />
            <Link
              href="/approach/"
              className="inline-flex w-fit items-center gap-1.5 rounded-full border border-stone-strong bg-ivory px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
            >
              <span>Explore our approach</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.num}
                className="relative rounded-2xl border border-stone-border bg-ivory p-6"
              >
                <span className="font-mono text-xs font-medium text-terracotta">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-xl font-normal text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {step.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DELIVERABLES */}
      <section className="border-b border-stone-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="PRACTICAL OUTPUTS"
                headline="Documents a teammate can use on a shift."
                copy="The exact deliverables depend on the agreed scope. Every artifact is written to be reviewed, approved, and applied by the people doing the work."
              />
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {DELIVERABLES.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-stone-border bg-ivory-card px-4 py-3.5"
                  >
                    <span className="font-mono text-xs text-teal">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-ink">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. INDUSTRIES AND USE CASES */}
      <section className="border-b border-stone-border bg-ivory-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="INTENDED USE CASES"
              headline="Built around service businesses and the moments customers move through."
            />
            <Link
              href="/industries/"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-terracotta hover:text-terracotta-hover"
            >
              <span>All industries and use cases</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-3 font-mono text-xs text-ink-subtle">
            Intended use cases only — not a record of completed client engagements.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {USE_CASES.map((uc) => (
              <div
                key={uc.title}
                className="rounded-2xl border border-stone-border bg-ivory p-6"
              >
                <h3 className="font-serif text-xl font-normal text-ink">
                  {uc.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {uc.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ILLUSTRATIVE WORK */}
      <section className="border-b border-stone-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone-strong bg-ivory-card p-6 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex rounded-full border border-terracotta/30 bg-terracotta-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-terracotta">
                  ILLUSTRATIVE SCENARIO · FICTIONAL EXAMPLE
                </span>
                <h2 className="mt-4 font-serif text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                  See how the method could work in practice.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-muted">
                  Explore a fictional subscription business example showing how
                  journey stages, support review, article outlines, human
                  escalation rules, and an operational target can be organized.
                </p>
                <div className="mt-6">
                  <Link
                    href="/work/"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-ink/90"
                  >
                    <span>Read the illustrative scenario</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-stone-border bg-ivory p-5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    SAMPLE MODEL INPUTS (NOT RESULTS)
                  </p>
                  <dl className="mt-4 divide-y divide-stone-border text-sm">
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-ink-muted">Journey stages</dt>
                      <dd className="font-mono font-medium text-ink">5 stages</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-ink-muted">Article outlines</dt>
                      <dd className="font-mono font-medium text-ink">15 outlines</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-ink-muted">Baseline median (input)</dt>
                      <dd className="font-mono font-medium text-ink">20 min</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-ink-muted">Hypothetical target</dt>
                      <dd className="font-mono font-medium text-terracotta">12 min</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. INSIGHTS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeader
              eyebrow="INSIGHTS"
              headline="Notes on customer experience and lifecycle operations."
            />
            <Link
              href="/insights/"
              className="inline-flex w-fit items-center gap-1.5 text-sm font-medium text-terracotta hover:text-terracotta-hover"
            >
              <span>All insights</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/insights/name-the-stage-before-you-outline-the-article/"
              className="group rounded-2xl border border-stone-border bg-ivory-card p-7 transition-all hover:border-stone-strong hover:shadow-md"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-teal">
                HELP-CENTER ARCHITECTURE
              </span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-ink group-hover:text-terracotta">
                Name the stage before you outline the article
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                A help-center outline without a journey stage is a page in
                search of a question. Why outlines should start from customer
                moments and conversation samples.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                Read note <ArrowRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              href="/insights/a-response-time-target-is-not-a-result/"
              className="group rounded-2xl border border-stone-border bg-ivory-card p-7 transition-all hover:border-stone-strong hover:shadow-md"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-teal">
                MEASUREMENT &amp; TARGETS
              </span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-ink group-hover:text-terracotta">
                A response-time target is not a result
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                A model can subtract two medians. The subtraction does not mean
                the queue got faster. Why baselines, targets, and observed
                results must stay separate.
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                Read note <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <CtaBand />
    </>
  );
}
