"use client";

import React, { useState } from "react";
import { FileSpreadsheet, Inbox, Mail, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export function DisconnectDiagram() {
  const [connected, setConnected] = useState(false);

  return (
    <div className="rounded-3xl border border-stone-border bg-ivory-card p-6 shadow-sm sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-stone-border pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ink-subtle">
            SYSTEM VIEW
          </p>
          <p className="mt-1 font-serif text-xl text-ink">
            {connected
              ? "Connected through one shared customer journey map"
              : "Three separate files that do not point to the same stage"}
          </p>
        </div>

        <div
          role="group"
          aria-label="Toggle system view"
          className="inline-flex rounded-full border border-stone-strong bg-ivory-soft p-1"
        >
          <button
            type="button"
            onClick={() => setConnected(false)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              !connected
                ? "bg-ink text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Three separate files
          </button>
          <button
            type="button"
            onClick={() => setConnected(true)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              connected
                ? "bg-terracotta text-white"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Connected journey
          </button>
        </div>
      </div>

      {/* 3 Areas */}
      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {/* File 1: Journey */}
        <div
          className={`rounded-2xl border p-5 transition-all ${
            connected
              ? "border-teal/40 bg-teal-soft/40"
              : "border-stone-border bg-ivory"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-strong bg-ivory-card text-ink">
              <FileSpreadsheet className="h-4 w-4" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {connected ? "Stage Anchor" : "File 01 · Slide Deck"}
            </span>
          </div>
          <h3 className="mt-4 font-serif text-lg text-ink">
            {connected ? "Shared Journey Stages" : "The Journey Slide"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {connected
              ? "Stages written in the customer's task language (Join, First use, Need help, Resolve, Renew or leave) with named handoff owners."
              : "Names broad marketing concepts like Awareness and Purchase that support staff cannot use on a shift."}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(connected
              ? ["01 Join", "02 First use", "03 Need help"]
              : ["Awareness", "Consideration", "Purchase"]
            ).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-border bg-ivory-card px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* File 2: Support Inbox */}
        <div
          className={`rounded-2xl border p-5 transition-all ${
            connected
              ? "border-teal/40 bg-teal-soft/40"
              : "border-stone-border bg-ivory"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-strong bg-ivory-card text-ink">
              <Inbox className="h-4 w-4" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {connected ? "Mapped to Stage" : "File 02 · Support Queue"}
            </span>
          </div>
          <h3 className="mt-4 font-serif text-lg text-ink">
            {connected ? "Stage-Tagged Conversations" : "The Support Inbox"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {connected
              ? "Conversations are classified against journey stages, with clear definitions for resolution and human escalation."
              : "Billing, how-to questions, bugs, and cancellation requests sit in one queue without stage context."}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(connected
              ? ["Stage 03 · Billing", "Stage 02 · Setup", "Human rule"]
              : ["Billing", "Bugs", "Other"]
            ).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-border bg-ivory-card px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* File 3: Lifecycle Messages */}
        <div
          className={`rounded-2xl border p-5 transition-all ${
            connected
              ? "border-teal/40 bg-teal-soft/40"
              : "border-stone-border bg-ivory"
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-strong bg-ivory-card text-ink">
              <Mail className="h-4 w-4" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {connected ? "Approved & Triggered" : "File 03 · Email Tool"}
            </span>
          </div>
          <h3 className="mt-4 font-serif text-lg text-ink">
            {connected ? "Stage-Anchored Messages" : "Lifecycle Sequences"}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {connected
              ? "Every welcome, onboarding, and renewal message has a stage, trigger, stop rule, and human approver."
              : "Welcome drips and renewal notes fire on separate calendars, sometimes contradicting what support just told the customer."}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {(connected
              ? ["Trigger + Stop rule", "Named approver", "Aligned copy"]
              : ["Day 1 Drip", "Day 7 Nudge", "No stop rule"]
            ).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-stone-border bg-ivory-card px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Connection Bar */}
      <div
        className={`mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border px-5 py-4 sm:flex-row sm:items-center ${
          connected
            ? "border-teal/30 bg-teal-soft text-ink"
            : "border-terracotta/25 bg-terracotta-soft/50 text-ink"
        }`}
      >
        <div className="flex items-center gap-3 text-sm">
          {connected ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-teal" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-terracotta" />
          )}
          <span>
            {connected
              ? "One shared map connects what the customer sees, what support classifies, and what lifecycle sends."
              : "Result: Customers walk one path, while three teams point to three incompatible records."}
          </span>
        </div>
        {!connected && (
          <button
            type="button"
            onClick={() => setConnected(true)}
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-terracotta hover:text-terracotta-hover"
          >
            <span>Connect them</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
