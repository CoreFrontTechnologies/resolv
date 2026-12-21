"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";

const FAQS = [
  {
    q: "What does Resolv do?",
    a: "Resolv provides customer experience and lifecycle work: journey mapping, support and resolution audits, help-center architecture, supervised draft replies with human handoff rules, onboarding and lifecycle messages, and voice-of-customer and retention analysis.",
  },
  {
    q: "Do you claim a measured drop in support cost or churn?",
    a: "No. Resolv does not claim a measured drop in support cost or churn. A target in an example is clearly labeled as a target.",
  },
  {
    q: "Do draft replies send themselves?",
    a: "No. Drafts are not autonomous agents. A human handoff rule names the person who may send, pause, or escalate.",
  },
  {
    q: "Is there a free audit or same-day proposal?",
    a: "No. A first conversation is a conversation. A written plan follows only if both sides agree to do that work.",
  },
  {
    q: "Do you need our full conversation archive?",
    a: "Not by default. A defined sample that the client is permitted to share can be reviewed. The limitations of the sample are documented.",
  },
  {
    q: "Will a better help center reduce our support cost?",
    a: "Resolv does not promise or claim that result. A clearer help center can be useful without necessarily changing support costs.",
  },
  {
    q: "Do you implement lifecycle automations?",
    a: "Not by default. Mapping and rules are the default deliverables. Implementation in a tool is separate work and only happens when agreed.",
  },
  {
    q: "Who is the legal operator?",
    a: "Resolv is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.",
  },
  {
    q: "How do we start?",
    a: "Use the contact page to describe the journey, support channel, and decision you need to make.",
  },
];

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
            Questions about scope, drafts, and claims.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
            Clear answers on how Resolv works, what it produces, and what it
            does not claim.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-stone-border rounded-3xl border border-stone-border bg-ivory-card">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;
              return (
                <div key={item.q} className="px-6 py-5 sm:px-8">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl font-normal text-ink sm:text-2xl">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-ink-subtle transition-transform ${
                        isOpen ? "rotate-180 text-terracotta" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-3 pr-8 text-base leading-relaxed text-ink-muted"
                    >
                      {item.a}
                    </div>
                  )}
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
