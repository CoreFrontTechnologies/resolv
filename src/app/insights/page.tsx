import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Editorial notes on customer experience, help-center architecture, and operational measurement.",
};

const ARTICLES = [
  {
    slug: "name-the-stage-before-you-outline-the-article",
    category: "HELP-CENTER ARCHITECTURE",
    title: "Name the stage before you outline the article",
    summary:
      "A help-center outline without a journey stage is a page in search of a question. Why outlines should start from customer moments and conversation samples rather than internal product menus.",
    readTime: "4 min read",
  },
  {
    slug: "a-response-time-target-is-not-a-result",
    category: "MEASUREMENT & TARGETS",
    title: "A response-time target is not a result",
    summary:
      "A model can subtract two medians. The subtraction does not mean the queue got faster. Why baselines, targets, and observed results must stay strictly separated.",
    readTime: "4 min read",
  },
];

export default function InsightsPage() {
  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
            INSIGHTS
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
            Notes on customer experience and lifecycle operations.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            Practical essays on stage mapping, help-center structure, human
            handoff rules, and honest operational measurement.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                href={`/insights/${article.slug}/`}
                className="group flex flex-col justify-between rounded-3xl border border-stone-border bg-ivory-card p-8 transition-all hover:-translate-y-0.5 hover:border-stone-strong hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs uppercase tracking-wider text-teal">
                      {article.category}
                    </span>
                    <span className="font-mono text-xs text-ink-subtle">
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-serif text-3xl font-normal text-ink group-hover:text-terracotta">
                    {article.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {article.summary}
                  </p>
                </div>
                <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-terracotta">
                  Read article <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
