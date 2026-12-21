"use client";

import React, { useState } from "react";
import { HERO_STAGES } from "@/data/site";
import { UserCheck, ArrowRight, Layers, MessageSquareText } from "lucide-react";

export function JourneySpecimen() {
  const [activeId, setActiveId] = useState<string>(HERO_STAGES[2].id);
  const activeStage =
    HERO_STAGES.find((stage) => stage.id === activeId) ?? HERO_STAGES[0];

  return (
    <div className="rounded-3xl border border-ink-panelBorder bg-ink-panel p-5 text-ivory shadow-xl sm:p-7">
      {/* Specimen Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-terracotta-soft/80">
            ILLUSTRATIVE JOURNEY SPECIMEN
          </p>
          <p className="mt-1 text-xs text-stone-warm/70">
            Interactive stage map with sample structure. Not live client data.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-panelBorder bg-white/5 px-2.5 py-1 font-mono text-[11px] text-stone-warm/80">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-muted" />
          5-stage example
        </span>
      </div>

      {/* Stage Selector Pills */}
      <div
        role="tablist"
        aria-label="Customer journey stages"
        className="mt-5 flex flex-wrap gap-2"
      >
        {HERO_STAGES.map((stage) => {
          const isActive = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setActiveId(stage.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? "bg-ivory text-ink"
                  : "border border-ink-panelBorder bg-transparent text-stone-warm/80 hover:border-stone-warm/40 hover:text-white"
              }`}
            >
              <span className="mr-1.5 font-mono opacity-60">{stage.stageNumber}</span>
              {stage.label}
            </button>
          );
        })}
      </div>

      {/* Connected Stage Track */}
      <div className="mt-5 hidden items-center gap-1 sm:flex" aria-hidden="true">
        {HERO_STAGES.map((stage, idx) => {
          const isActive = stage.id === activeStage.id;
          return (
            <React.Fragment key={stage.id}>
              <div
                className={`h-2 flex-1 rounded-full transition-colors ${
                  isActive ? "bg-terracotta" : "bg-ink-panelBorder"
                }`}
              />
              {idx < HERO_STAGES.length - 1 && (
                <ArrowRight className="h-3 w-3 shrink-0 text-stone-warm/40" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Inner Detail Card */}
      <div
        role="tabpanel"
        aria-label={`${activeStage.label} stage details`}
        className="mt-5 rounded-2xl border border-ink-panelBorder bg-black/25 p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-panelBorder pb-3.5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-stone-warm/60">
              Stage {activeStage.stageNumber} · Owner: {activeStage.owner}
            </span>
            <h3 className="mt-1 font-serif text-xl font-normal text-ivory">
              {activeStage.label}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-3 py-1 font-mono text-[11px] font-medium text-ink">
            <UserCheck className="h-3 w-3 text-terracotta" />
            {activeStage.ruleStatus}
          </span>
        </div>

        <div className="mt-4 space-y-4 text-sm">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-warm/55">
              Channel
            </p>
            <p className="mt-1 text-stone-warm">{activeStage.channel}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-stone-warm/55">
              Customer moment
            </p>
            <p className="mt-1 leading-relaxed text-stone-warm/90">
              {activeStage.customerMoment}
            </p>
          </div>

          <div className="rounded-xl border border-ink-panelBorder bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-terracotta-soft">
              <Layers className="h-3.5 w-3.5" />
              Connected artifact
            </div>
            <p className="mt-1.5 text-sm text-ivory">
              {activeStage.connectedArtifact}
            </p>
          </div>

          <div className="rounded-xl border border-ink-panelBorder bg-white/[0.03] p-3.5">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-teal-soft">
              <MessageSquareText className="h-3.5 w-3.5" />
              Human decision rule
            </div>
            <p className="mt-1.5 text-sm text-stone-warm/90">
              {activeStage.humanDecision}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-stone-warm/65">
        <span>Drafts and rules require a named human owner.</span>
        <span className="font-mono text-[11px] text-terracotta-soft">
          Click any stage above
        </span>
      </div>
    </div>
  );
}
