import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "Name the stage before you write the artifact. How Resolv connects journey mapping, support review, help-center outlines, draft-reply rules, and lifecycle messages.",
};

const STAGES = [
  {
    number: "01",
    title: "Name the journey",
    description:
      "Write the stages, the owner of each handoff, and the questions the map is not ready to answer.",
    artifact: "Stage definitions, entry/exit criteria, and open-questions list.",
  },
  {
    number: "02",
    title: "Read the work already happening",
    description:
      "Review a sample of conversations, the current help center, and the messages already being sent against those stages.",
    artifact: "Sample-review note, contact taxonomy, and message inventory.",
  },
  {
    number: "03",
    title: "Write the artifacts",
    description:
      "Attach outlines, handoff rules, and message maps to the appropriate stages. A draft remains a draft until a person applies the rule.",
    artifact: "Help-center outlines, reply patterns, human handoff rules, and trigger/stop sheets.",
  },
  {
    number: "04",
    title: "Say what was not measured",
    description:
      "Targets, if any, are labeled as targets. Support cost and churn are not reported as results of the work.",
    artifact: "Sample limitations note and target-definition sheet.",
  },
];

const PRINCIPLES = [
  {
    title: "The stage comes first",
    copy: "Articles, replies, and lifecycle messages attach to a journey stage, or they wait.",
  },
  {
    title: "A draft is not a reply",
    copy: "Someone named in the handoff rule accepts, edits, or rejects it. Drafts are not autonomous agents.",
  },
  {
    title: "Targets stay labeled",
    copy: "A minute saved in a model is not a measured drop in support cost or churn.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
              OUR APPROACH
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              Name the stage before you write the artifact.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Resolv writes the journey in the language of the customer&apos;s
              task, then attaches support review, help-center outlines,
              draft-reply rules, and lifecycle messages to those stages.
            </p>
          </div>
        </div>
      </section>

      {/* Four Stages Timeline */}
      <section className="border-b border-stone-border bg-ivory-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-subtle">
            THE FOUR-STAGE SEQUENCE
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {STAGES.map((stage) => (
              <div
                key={stage.number}
                className="flex flex-col justify-between rounded-3xl border border-stone-border bg-ivory p-7 sm:p-8"
              >
                <div>
                  <span className="inline-flex rounded-full bg-ink px-3 py-1 font-mono text-xs text-white">
                    Stage {stage.number}
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-normal text-ink sm:text-3xl">
                    {stage.number} — {stage.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-muted">
                    {stage.description}
                  </p>
                </div>
                <div className="mt-6 rounded-xl border border-stone-border bg-ivory-card px-4 py-3 text-xs text-ink-muted">
                  <strong className="font-mono uppercase tracking-wider text-teal">
                    Typical output:{" "}
                  </strong>
                  {stage.artifact}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three Supporting Principles */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
            OPERATING PRINCIPLES
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-4xl">
            Three rules that keep the work honest.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-stone-border bg-ivory-card p-6 sm:p-8"
              >
                <h3 className="font-serif text-2xl font-normal text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {p.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/work/"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-ink/90"
            >
              <span>See this applied in an illustrative scenario</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services/"
              className="inline-flex items-center rounded-full border border-stone-strong bg-ivory-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
            >
              Browse services
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
