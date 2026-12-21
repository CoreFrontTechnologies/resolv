import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  copy?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  headline,
  copy,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-3xl font-normal leading-tight tracking-tight text-ink sm:text-4xl">
        {headline}
      </h2>
      {copy && (
        <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
          {copy}
        </p>
      )}
    </div>
  );
}
