import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "A response-time target is not a result",
  description:
    "A model can subtract two medians. The subtraction does not mean the queue got faster.",
};

export default function ArticleTwoPage() {
  return (
    <>
      <article className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-ink-subtle hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>

          <header className="mt-6 border-b border-stone-border pb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-teal">
              MEASUREMENT &amp; TARGETS
            </p>
            <h1 className="mt-3 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              A response-time target is not a result
            </h1>
            <p className="mt-5 font-serif text-xl italic leading-relaxed text-ink-muted">
              “A model can subtract two medians. The subtraction does not mean
              the queue got faster.”
            </p>
          </header>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-muted">
            <p>
              In operational planning, it is common to set a goal for how quickly
              a support team responds to a customer. The trouble begins when a
              planning target is discussed as if it were an observed outcome—or
              worse, converted into a claimed reduction in support cost or
              churn.
            </p>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Baselines, targets, and differences
            </h2>
            <p>
              A <strong>baseline</strong> is a starting reference point—either
              measured from a defined queue export using an agreed definition,
              or entered as a model input for planning. A <strong>target</strong>{" "}
              is a hypothesis about what a team aims to reach under specific
              routing and staffing conditions.
            </p>

            <div className="rounded-2xl border border-stone-border bg-ivory-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                HYPOTHETICAL MODEL INPUTS (ILLUSTRATIVE)
              </p>
              <dl className="mt-4 divide-y divide-stone-border text-sm">
                <div className="flex justify-between py-2">
                  <dt className="text-ink-muted">Baseline model</dt>
                  <dd className="font-mono font-medium text-ink">20 minutes</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-ink-muted">Hypothetical target</dt>
                  <dd className="font-mono font-medium text-terracotta">
                    12 minutes
                  </dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-ink-muted">
                    Difference (20 minus 12)
                  </dt>
                  <dd className="font-mono font-medium text-ink">
                    8 minutes (target gap only)
                  </dd>
                </div>
              </dl>
              <p className="mt-3 text-xs text-ink-subtle">
                These figures are hypothetical model inputs used in Resolv&apos;s
                illustrative scenario, not live queue observations.
              </p>
            </div>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Why consistent definitions come first
            </h2>
            <p>
              Before anyone compares two response-time numbers, two reviewers
              must agree on what &ldquo;first response&rdquo; and
              &ldquo;resolved&rdquo; actually mean. Does an automated
              acknowledgment count as a first response? If a ticket is closed
              without confirming the customer&apos;s issue was solved, does that
              count as a resolution? Without written definitions, a faster
              average can simply be a change in labeling.
            </p>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Why speed alone does not prove lower cost or churn
            </h2>
            <p>
              Even when a team later observes a real change in median first
              response in a live queue export, that single metric does not prove
              lower support cost or improved customer retention. Cost and churn
              depend on staffing, product stability, pricing, and customer fit.
              Keeping targets labeled as targets protects the team from making
              claims the data cannot support.
            </p>
          </div>

          <div className="mt-12 border-t border-stone-border pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              RELATED INSIGHT
            </p>
            <Link
              href="/insights/name-the-stage-before-you-outline-the-article/"
              className="mt-3 flex items-center justify-between rounded-2xl border border-stone-border bg-ivory-card p-5 transition-colors hover:border-stone-strong"
            >
              <div>
                <h3 className="font-serif text-xl text-ink">
                  Name the stage before you outline the article
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Why help-center outlines should start from customer journey
                  stages.
                </p>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-terracotta" />
            </Link>
          </div>
        </div>
      </article>

      <CtaBand />
    </>
  );
}
