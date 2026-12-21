import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Name the stage before you outline the article",
  description:
    "A help-center outline without a journey stage is a page in search of a question.",
};

export default function ArticleOnePage() {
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
              HELP-CENTER ARCHITECTURE
            </p>
            <h1 className="mt-3 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              Name the stage before you outline the article
            </h1>
            <p className="mt-5 font-serif text-xl italic leading-relaxed text-ink-muted">
              “A help-center outline without a journey stage is a page in search
              of a question.”
            </p>
          </header>

          <div className="mt-8 space-y-6 text-base leading-relaxed text-ink-muted">
            <p>
              Most help centers grow by accretion. A product team ships a new
              setting, someone writes a page named after that setting, and six
              months later the knowledge base mirrors the software&apos;s
              navigation bar—or the company&apos;s internal org chart.
            </p>
            <p>
              Customers do not arrive at a help center looking for an internal
              department. They arrive from a specific moment in their journey:
              they just signed up and cannot find where to start, they hit a
              failed payment before renewal, or they are trying to figure out
              whether to pause or cancel.
            </p>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Why product menus miss customer questions
            </h2>
            <p>
              Product menus are organized around features. Customer questions are
              organized around tasks and uncertainties. When a help center is
              structured strictly by feature name, a customer in their first
              week has to guess which menu item contains the setup step they
              need. Worse, billing questions and how-to questions get mixed
              together under generic headings.
            </p>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Starting from journey stages and conversation samples
            </h2>
            <p>
              Before outlining a single article, a team should place existing
              pages onto the customer journey stages and compare that placement
              with a reviewed sample of real support conversations. The sample
              shows which questions actually appear at each stage—and which
              questions are too sensitive or ambiguous for self-service and
              should stay with a person.
            </p>

            <div className="rounded-2xl border border-stone-border bg-ivory-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                ILLUSTRATIVE EXAMPLE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink">
                In Resolv&apos;s{" "}
                <Link href="/work/" className="underline hover:text-terracotta">
                  illustrative subscription scenario
                </Link>
                , a fictional business with 5 journey stages scopes 15 article
                outlines—an illustrative layout of 3 outlines per stage. Each
                outline names its journey stage, its owner, and the exact
                question from the conversation sample it is meant to answer.
              </p>
            </div>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Every outline needs three anchors
            </h2>
            <ul className="space-y-2 pl-5 text-ink">
              <li>
                <strong>1. The journey stage</strong> where the customer asks
                the question.
              </li>
              <li>
                <strong>2. The named owner</strong> responsible for reviewing
                and updating the page when the product or policy changes.
              </li>
              <li>
                <strong>3. The specific question</strong> the outline answers—plus
                an explicit rule for when the question must escalate to a human.
              </li>
            </ul>

            <h2 className="pt-4 font-serif text-2xl font-normal text-ink">
              Outlines are scope, not deflection
            </h2>
            <p>
              Writing fifteen article outlines is a planning deliverable. It is
              not fifteen published articles, and it is not evidence of support
              deflection or lower support cost. A clearer help-center structure
              makes documentation easier to maintain and easier for teammates to
              point to—without pretending an outline is a queue metric.
            </p>
          </div>

          <div className="mt-12 border-t border-stone-border pt-8">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              RELATED INSIGHT
            </p>
            <Link
              href="/insights/a-response-time-target-is-not-a-result/"
              className="mt-3 flex items-center justify-between rounded-2xl border border-stone-border bg-ivory-card p-5 transition-colors hover:border-stone-strong"
            >
              <div>
                <h3 className="font-serif text-xl text-ink">
                  A response-time target is not a result
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Why baselines, targets, and observed results must stay
                  separate.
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
