import type { Metadata } from "next";
import { AlertTriangle, CheckCircle2, FileWarning } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Illustrative Scenario — Work",
  description:
    "Illustrative scenario for a fictional subscription business showing how journey stages, support review, 15 article outlines, human escalation rules, and a hypothetical operational target can be organized.",
};

const TIMELINE = [
  {
    week: "Week 1",
    task: "Name the five stages.",
    detail: "Entry, exit, channel, and handoff owner for each stage.",
  },
  {
    week: "Week 2",
    task: "Review the conversation sample against those stages.",
    detail: "Classify billing vs. how-to contacts and document sample limits.",
  },
  {
    week: "Weeks 3–4",
    task: "Write the 15 outlines and human escalation rules.",
    detail: "Outlines only (not published articles) plus named sender approval rules.",
  },
  {
    week: "Weeks 5–6",
    task: "Write the target model and limitations note.",
    detail: "Label the 20-minute baseline input and 12-minute hypothetical target.",
  },
];

const FIGURES = [
  {
    metric: "Journey stages",
    value: "5",
    meaning: "Planning count for the fictional business",
  },
  {
    metric: "Help-center article outlines",
    value: "15",
    meaning: "Outlines only, not published articles",
  },
  {
    metric: "Outlines per stage in an even split",
    value: "3",
    meaning: "15 divided by 5; arithmetic for layout",
  },
  {
    metric: "Baseline median first response",
    value: "20 minutes",
    meaning: "Model input, not a live measurement",
  },
  {
    metric: "Hypothetical target median first response",
    value: "12 minutes",
    meaning: "Target, not observed result",
  },
  {
    metric: "Difference",
    value: "8 minutes",
    meaning: "20 minus 12; target gap only",
  },
];

const LIMITATIONS = [
  "The subscription business is fictional.",
  "Resolv has not done this work for a named customer.",
  "The 20-minute and 12-minute figures are model inputs, not live queue measurements.",
  "The eight-minute difference is a target, not a measured reduction.",
  "The example does not claim a measured drop in support cost or churn.",
  "The conversation review is a sample, not a census.",
  "Draft replies are not autonomous agents.",
  "Drafts do not send themselves.",
  "Fifteen article outlines are not fifteen published articles.",
  "The example does not claim a deflection rate.",
];

export default function WorkPage() {
  return (
    <>
      {/* Prominent Disclosure Banner */}
      <div className="border-b border-terracotta/30 bg-terracotta-soft px-4 py-3.5 text-center">
        <p className="mx-auto flex max-w-4xl items-center justify-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-terracotta">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            ILLUSTRATIVE SCENARIO — NOT A REAL CLIENT ENGAGEMENT OR REPORTED RESULT.
          </span>
        </p>
      </div>

      {/* Hero */}
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-teal">
            WORK / ILLUSTRATIVE SCENARIO
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
            A journey and help-center plan for an example subscription business.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            This fictional subscription business has one product. Billing
            questions and how-to questions arrive in the same queue, while its
            help center is an unordered list. This example demonstrates how the
            work could be structured. It is not a Resolv engagement or a
            reported result.
          </p>
        </div>
      </section>

      {/* Challenge & Starting Assumptions */}
      <section className="border-b border-stone-border bg-ivory-card py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-ivory p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-terracotta">
                CHALLENGE (FICTIONAL)
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink">
                The fictional team could not say which of five customer moments
                produced a conversation. It also had no human rule for when a
                drafted reply could be sent, and it had started discussing
                response time without a baseline definition.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-ivory p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-teal">
                STARTING ASSUMPTIONS
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>• One subscription product is in scope.</li>
                <li>• The example maps five journey stages.</li>
                <li>• A sample of conversations can be reviewed (not a census).</li>
                <li>
                  • The writing scope is 15 help-center article outlines, not 15
                  published articles.
                </li>
                <li>
                  • A median first-response figure of 20 minutes and a target of
                  12 minutes are inputs to a mock operational model, not live
                  queue observations.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy, Scope & Timeline */}
      <section className="border-b border-stone-border py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-teal">
                STRATEGY &amp; SCOPE
              </p>
              <h2 className="mt-3 font-serif text-3xl font-normal text-ink">
                How the six-week example is structured.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                Map the five stages, review the conversation sample against them,
                write 15 help-center article outlines, and create human
                escalation rules for supervised drafts. Set a hypothetical
                operational target for median first response and label the gap as
                a target.
              </p>

              <div className="mt-6 rounded-2xl border border-stone-border bg-ivory-card p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                  SCOPE AND DELIVERABLES
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink">
                  <li>• Five journey stages</li>
                  <li>• Review of a conversation sample</li>
                  <li>• Fifteen help-center article outlines</li>
                  <li>• Human escalation rules for supervised draft replies</li>
                  <li>• A mock operational target for median first response</li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-subtle">
                TIMELINE (SIX WEEKS IN FICTIONAL EXAMPLE)
              </p>
              <div className="mt-4 space-y-3">
                {TIMELINE.map((item) => (
                  <div
                    key={item.week}
                    className="rounded-2xl border border-stone-border bg-ivory-card p-5"
                  >
                    <span className="font-mono text-xs font-medium text-terracotta">
                      {item.week}
                    </span>
                    <h3 className="mt-1 font-serif text-xl text-ink">
                      {item.task}
                    </h3>
                    <p className="mt-1 text-sm text-ink-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-mono text-xs text-ink-subtle">
                Nothing in this calendar is a measured change in the support queue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Illustrative Figures Table */}
      <section className="border-b border-stone-border bg-ivory-card py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
            ILLUSTRATIVE FIGURES (MODEL INPUTS ONLY)
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-ink">
            Model arithmetic, not observed results.
          </h2>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-stone-border bg-ivory">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-stone-border bg-ivory-soft">
                  <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    Sample figure
                  </th>
                  <th className="px-5 py-3.5 text-right font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    Value
                  </th>
                  <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    What it means
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-border">
                {FIGURES.map((row) => (
                  <tr key={row.metric}>
                    <td className="px-5 py-3.5 font-medium text-ink">
                      {row.metric}
                    </td>
                    <td className="px-5 py-3.5 text-right font-mono font-medium text-terracotta">
                      {row.value}
                    </td>
                    <td className="px-5 py-3.5 text-ink-muted">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-ivory p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                EXPLAIN THE CALCULATIONS
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                15 outlines divided by 5 stages equals 3 outlines per stage in an
                even split. This is arithmetic for the layout, not evidence that
                each stage deserves the same number of articles.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                20 minutes minus 12 minutes equals 8 minutes. The eight-minute
                difference is a hypothetical target gap, not a measured
                reduction in response time, support cost, or churn.
              </p>
            </div>

            <div className="rounded-2xl border border-stone-border bg-ivory p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-teal">
                WHAT WOULD BE MEASURED
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-muted">
                <li>• Whether each stage has an entry, exit, and owner.</li>
                <li>• Whether each outline names the stage it serves.</li>
                <li>• Whether escalation rules name the person who may send.</li>
                <li>
                  • The gap between the baseline model and the hypothetical
                  target, clearly labeled as a target.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Limitations, Lessons, Evidence */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-terracotta/30 bg-terracotta-soft/40 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-terracotta">
              <FileWarning className="h-5 w-5" />
              <h2 className="font-serif text-2xl font-normal text-ink">
                Limitations of this illustrative scenario
              </h2>
            </div>
            <ul className="mt-5 grid gap-2.5 text-sm text-ink sm:grid-cols-2">
              {LIMITATIONS.map((lim) => (
                <li key={lim} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                  <span>{lim}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-ivory-card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                THREE LESSONS
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                <li>
                  <strong>1.</strong> Name the stage before outlining the
                  article, or the help center copies the organizational chart.
                </li>
                <li>
                  <strong>2.</strong> Write the human escalation rule before
                  anyone treats a draft as a reply.
                </li>
                <li>
                  <strong>3.</strong> A faster target is a hypothesis about
                  routing and staffing, not a result or a cost/churn claim.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-stone-border bg-ivory-card p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-teal">
                EVIDENCE REQUIRED FOR A REAL CASE STUDY
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>
                    Permissioned access to a real conversation sample and the
                    dates it covers.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>A stage map accepted by a real team.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>Approved outlines and escalation rules.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <span>
                    A queue export using the same first-response definition if
                    anyone later wants to test a target.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
