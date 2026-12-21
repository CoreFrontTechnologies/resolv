"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Mail, ShieldAlert } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  organisation: string;
  need: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  need?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organisation: "",
    need: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validated, setValidated] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) {
      next.email = "Please enter your work email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address format.";
    }
    if (!form.organisation.trim()) {
      next.organisation = "Please enter your organisation.";
    }
    if (!form.need.trim()) {
      next.need = "Please describe what you need.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidated(true);
    } else {
      setValidated(false);
    }
  }

  const mailtoHref = `mailto:?subject=${encodeURIComponent(
    `Resolv inquiry — ${form.organisation || "Customer journey"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nWork email: ${form.email}\nOrganisation: ${form.organisation}\n\nWhat we need:\n${form.need}`
  )}`;

  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-teal">
              CONTACT
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight tracking-tight text-ink sm:text-5xl">
              Map a customer journey.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Tell us the journey you want mapped, the support channel you
              already run, and the decision you need to make.
            </p>

            <div className="mt-8 rounded-2xl border border-stone-border bg-ivory-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                HELPFUL TO INCLUDE
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                <li>• Which customer journey you want to map.</li>
                <li>• Which support channel you currently operate.</li>
                <li>
                  • Whether you need help with support conversations, a help
                  center, lifecycle messaging, or customer feedback.
                </li>
                <li>• What decision you need the work to support.</li>
              </ul>
            </div>

            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-terracotta/30 bg-terracotta-soft/50 p-4 text-sm text-ink">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-terracotta" />
              <p>
                <strong>Do not send customer records or conversation exports through this form.</strong>
              </p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-stone-border bg-ivory-card p-6 shadow-sm sm:p-10">
              <div className="mb-6 rounded-xl border border-stone-border bg-ivory px-4 py-3 text-xs leading-relaxed text-ink-muted">
                This form does not send email. Submitting it only checks that
                the fields are filled in. Nothing is delivered to an inbox.
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-ink"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setValidated(false);
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/60 focus:border-terracotta"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-ink"
                  >
                    Work email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      setValidated(false);
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "err-email" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/60 focus:border-terracotta"
                    placeholder="you@company.example"
                  />
                  {errors.email && (
                    <p id="err-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-org"
                    className="block text-sm font-medium text-ink"
                  >
                    Organisation
                  </label>
                  <input
                    id="contact-org"
                    name="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={(e) => {
                      setForm({ ...form, organisation: e.target.value });
                      setValidated(false);
                    }}
                    aria-invalid={Boolean(errors.organisation)}
                    aria-describedby={errors.organisation ? "err-org" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/60 focus:border-terracotta"
                    placeholder="Your company or team"
                  />
                  {errors.organisation && (
                    <p id="err-org" className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.organisation}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-need"
                    className="block text-sm font-medium text-ink"
                  >
                    What do you need?
                  </label>
                  <textarea
                    id="contact-need"
                    name="need"
                    rows={5}
                    value={form.need}
                    onChange={(e) => {
                      setForm({ ...form, need: e.target.value });
                      setValidated(false);
                    }}
                    aria-invalid={Boolean(errors.need)}
                    aria-describedby={errors.need ? "err-need" : undefined}
                    className="mt-1.5 w-full rounded-xl border border-stone-strong bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-subtle/60 focus:border-terracotta"
                    placeholder="Describe the journey, support channel, and decision you need to make..."
                  />
                  {errors.need && (
                    <p id="err-need" className="mt-1.5 flex items-center gap-1.5 text-xs text-terracotta">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.need}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-full bg-terracotta px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-terracotta-hover"
                  >
                    Check message
                  </button>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-strong bg-ivory px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-stone-warm"
                  >
                    <Mail className="h-4 w-4 text-ink-muted" />
                    <span>Open draft in email app (mailto:)</span>
                  </a>
                </div>
              </form>

              {validated && (
                <div
                  role="status"
                  className="mt-6 rounded-2xl border border-teal/30 bg-teal-soft p-5 text-sm text-ink"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" />
                    <div>
                      <p className="font-medium text-ink">
                        Local check passed — all required fields are filled in.
                      </p>
                      <p className="mt-1 text-ink-muted">
                        Nothing was sent to an inbox. This form only checks
                        fields in your browser. If you would like to copy this
                        note into your own email client, use the{" "}
                        <a
                          href={mailtoHref}
                          className="font-medium text-terracotta underline"
                        >
                          Open draft in email app
                        </a>{" "}
                        link above.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
