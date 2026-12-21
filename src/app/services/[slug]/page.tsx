import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { CtaBand } from "@/components/CtaBand";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = service.relatedSlugs
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* Hero */}
      <section className="border-b border-stone-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle">
            <Link href="/services/" className="hover:text-ink">
              Services
            </Link>
            <span>/</span>
            <span className="font-mono text-ink-muted">{service.title}</span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
                {service.eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
                {service.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {service.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                >
                  <span>Map a customer journey</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/work/"
                  className="inline-flex items-center rounded-full border border-stone-strong bg-ivory-card px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
                >
                  See illustrative scenario
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-stone-border bg-ivory-card p-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-terracotta">
                  WHO IT IS FOR
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {service.whoItIsFor}
                </p>
                <div className="mt-5 border-t border-stone-border pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    THE JOB TO BE DONE
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.jobToBeDone}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Included vs Excluded */}
      <section className="border-b border-stone-border bg-ivory-card py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-teal/30 bg-teal-soft/35 p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-teal">
                INCLUDED WORK
              </p>
              <ul className="mt-5 space-y-3">
                {service.included.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-border bg-ivory p-6 sm:p-8">
              <p className="font-mono text-xs font-medium uppercase tracking-wider text-terracotta">
                NOT INCLUDED
              </p>
              <ul className="mt-5 space-y-3">
                {service.excluded.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Deliverables & Client Supplies */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-border bg-ivory p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                DELIVERABLES
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-medium text-ink">
                {service.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="font-mono text-xs text-terracotta">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-border bg-ivory p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                WHAT THE CLIENT SUPPLIES
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                {service.clientSupplies.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-subtle" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How the work is carried out + Progress */}
      <section className="border-b border-stone-border py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-teal">
                HOW THE WORK IS CARRIED OUT
              </p>
              <ol className="mt-6 space-y-4">
                {service.howCarriedOut.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-4 rounded-2xl border border-stone-border bg-ivory-card p-5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-mono text-xs text-white">
                      {idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed text-ink sm:text-base">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-ink-panelBorder bg-ink-panel p-6 text-ivory sm:p-8">
                <p className="font-mono text-xs uppercase tracking-widest text-terracotta-soft">
                  HOW PROGRESS IS MEASURED
                </p>
                <p className="mt-4 text-base leading-relaxed text-stone-warm/90">
                  {service.howMeasured}
                </p>
              </div>

              {service.faqs.length > 0 && (
                <div className="mt-6 rounded-2xl border border-stone-border bg-ivory-card p-6 sm:p-8">
                  <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    IMPORTANT QUESTIONS
                  </p>
                  <div className="mt-4 space-y-5">
                    {service.faqs.map((faq) => (
                      <div key={faq.q}>
                        <h3 className="font-serif text-lg text-ink">{faq.q}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-ink-subtle">
            RELATED SERVICES
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}/`}
                className="group rounded-2xl border border-stone-border bg-ivory-card p-6 transition-colors hover:border-stone-strong"
              >
                <span className="font-mono text-xs text-terracotta">
                  {rel.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-ink group-hover:text-terracotta">
                  {rel.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{rel.shortSummary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
