import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, RefreshCw, BookOpen, PackageCheck, Users } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Industries and Use Cases",
  description:
    "Intended use cases for Resolv: subscription businesses, software with a help center, commerce after the purchase, and member and account services.",
};

const INDUSTRIES = [
  {
    title: "Subscription businesses",
    icon: RefreshCw,
    tag: "INTENDED USE CASE 01",
    summary:
      "Useful when joining, first use, billing, and cancellation are easy to blur.",
    detail:
      "In recurring models, a single inbox often receives how-to questions, card failures, plan changes, and cancellation requests at the same time. Separating the stages clarifies which message belongs to which moment and who approves exceptions.",
    note: "The illustrative example on the Work page uses this situation and is fictional.",
    href: "/work/",
    linkLabel: "See the illustrative subscription scenario",
  },
  {
    title: "Software with a help center",
    icon: BookOpen,
    tag: "INTENDED USE CASE 02",
    summary:
      "The help center and support queue need the same stage names.",
    detail:
      "When documentation is organized around internal product menus, customers still write to support with task-level questions. Mapping both the help center and a sample of conversations to the same journey stages exposes where outlines are missing or outdated.",
    note: "Resolv does not claim a tooling specialty or a deflection rate.",
    href: "/services/help-center-architecture/",
    linkLabel: "Explore help-center architecture",
  },
  {
    title: "Commerce after the purchase",
    icon: PackageCheck,
    tag: "INTENDED USE CASE 03",
    summary:
      "Delivery, returns, and replacement are customer journey stages.",
    detail:
      "Post-purchase communication often breaks down between shipping notifications, return policies, and support replies. Naming the post-purchase stages aligns what the order email promises with what a support teammate can actually resolve.",
    note: "The work is the path and the messages, not a store build.",
    href: "/services/onboarding-and-lifecycle-messages/",
    linkLabel: "Explore lifecycle messages",
  },
  {
    title: "Member and account services",
    icon: Users,
    tag: "INTENDED USE CASE 04",
    summary:
      "Accounts that renew, lapse, or need a person.",
    detail:
      "Membership and account-based organizations rely on clear renewal windows, lapse rules, and human escalation paths. Coding why members write helps teams see which questions are procedural and which require judgment.",
    note: "The analysis can describe why people write. It does not claim a measured change in retention.",
    href: "/services/voice-of-customer-and-retention-analysis/",
    linkLabel: "Explore VoC and retention analysis",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
              INDUSTRIES AND USE CASES
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              Where customer journeys need clearer ownership.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              These are intended use cases for Resolv&apos;s methodology—not a
              record of completed client projects.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div
                  key={ind.title}
                  className="flex flex-col justify-between rounded-3xl border border-stone-border bg-ivory-card p-7 sm:p-9"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-border bg-ivory text-terracotta">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                        {ind.tag}
                      </span>
                    </div>
                    <h2 className="mt-5 font-serif text-3xl font-normal text-ink">
                      {ind.title}
                    </h2>
                    <p className="mt-3 text-base font-medium text-ink">
                      {ind.summary}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {ind.detail}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-stone-border pt-5">
                    <p className="text-xs text-ink-subtle">{ind.note}</p>
                    <Link
                      href={ind.href}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-terracotta hover:text-terracotta-hover"
                    >
                      <span>{ind.linkLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
