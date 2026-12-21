import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy and Legal Notice",
  description:
    "Describes the Resolv website as built today: static files, local-only contact form validation, no analytics tags, and legal operator details.",
};

export default function LegalPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
          LEGAL
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
          Privacy and legal notice
        </h1>

        <div className="mt-6 rounded-2xl border border-stone-strong bg-ivory-card p-6 text-sm leading-relaxed text-ink">
          This page describes the Resolv website as it is built today. It is
          not a complete privacy policy or a set of commercial terms, and it
          should be reviewed by counsel before the site is treated as the
          company&apos;s legal notice.
        </div>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-ink-muted">
          <section>
            <h2 className="font-serif text-2xl font-normal text-ink">
              What this website does
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
              <li>• The pages are static files.</li>
              <li>• There is no account.</li>
              <li>• There is no payment functionality.</li>
              <li>
                • There are no analytics or advertising tags in the current
                build.
              </li>
              <li>
                • The contact form does not transmit what visitors type.
              </li>
              <li>
                • The form checks fields in the browser and then tells visitors
                that nothing was sent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-normal text-ink">
              What is not published
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm sm:text-base">
              <li>• Refund rules.</li>
              <li>• Fees.</li>
              <li>• Response-time promises.</li>
              <li>• Contract terms.</li>
            </ul>
            <p className="mt-4 text-sm text-ink">
              Any engagement requires its own written agreement.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-normal text-ink">
              Legal entity
            </h2>
            <p className="mt-3 text-sm sm:text-base">{SITE.legalEntity}</p>
            <address className="mt-3 text-sm not-italic text-ink-muted">
              {SITE.address.line1}, {SITE.address.line2}, {SITE.address.cityStateZip},{" "}
              {SITE.address.country}.
            </address>
            <p className="mt-2 text-xs text-ink-subtle">
              Supplied company address, not a visitor office.
            </p>
          </section>

          <section className="border-t border-stone-border pt-6 text-sm text-ink-subtle">
            If the website later introduces analytics, advertising, server-side
            form transmission, or other data collection, this notice must be
            updated to describe the real implementation.
          </section>
        </div>
      </div>
    </section>
  );
}
