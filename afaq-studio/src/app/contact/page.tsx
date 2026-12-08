import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Plus } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell AFAQ Studio about your brand, product or website project. We reply to every enquiry within two business days.",
};

const details = [
  {
    label: "Email",
    value: "hello@afaqstudio.com",
    href: "mailto:hello@afaqstudio.com",
  },
  {
    label: "Phone",
    value: "+92 300 1234567",
    href: "tel:+923001234567",
  },
  {
    label: "Studio",
    value: "Karachi, Pakistan",
    note: "Working worldwide",
  },
  {
    label: "Availability",
    value: "Booking Q1 2027",
    note: "Two project slots",
  },
];

const nextSteps = [
  {
    title: "We read it",
    body: "Every enquiry is read by Afaq, not a sales team or an autoresponder.",
  },
  {
    title: "We reply",
    body: "Within two business days, with questions or a time to talk properly.",
  },
  {
    title: "We scope",
    body: "A short call, a clear proposal and a start date everyone can plan around.",
  },
];

const faqs = [
  {
    question: "How do projects usually start?",
    answer:
      "Most projects start with a short intro call, followed by a written proposal covering scope, timeline, cost and who does what. We don’t start work until everyone is clear on the outcome.",
  },
  {
    question: "What does a project cost?",
    answer:
      "Brand and website engagements typically start around $5k; product design and build work is usually $15k and up. We scope to the problem rather than selling a fixed package — and we’ll tell you honestly if the budget and ambition don’t match.",
  },
  {
    question: "Do you work with clients outside Pakistan?",
    answer:
      "Yes. We work remotely with clients across time zones and keep communication async-friendly. We make sure there are overlapping hours each week for real working sessions.",
  },
  {
    question: "Can you work with our in-house team?",
    answer:
      "Absolutely. We can embed with your team, hand over a design system, or work alongside your engineers. The goal is always to leave you more capable, not more dependent.",
  },
];

export default function ContactPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden="true" />
        <div
          className="absolute -right-20 top-10 -z-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-24">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              Contact
            </p>
            <h1 className="mt-4 text-balance font-serif text-[clamp(3rem,6.4vw,5.4rem)] leading-[0.93] tracking-tightest text-ink">
              Let’s make something <em className="text-forest">good.</em>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              Tell us what you’re building, where you’re stuck, or what you want
              to launch next. We read every message and reply within two
              business days.
            </p>

            <dl className="mt-10 border-y border-ink/10">
              {details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex items-start justify-between gap-6 border-b border-ink/10 py-4 last:border-b-0"
                >
                  <dt className="pt-0.5 text-[10px] uppercase tracking-[0.18em] text-ink/55">
                    {detail.label}
                  </dt>
                  <dd className="text-right text-sm">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        className="font-medium text-ink transition-colors hover:text-forest"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="font-medium text-ink">{detail.value}</span>
                    )}
                    {detail.note ? (
                      <span className="mt-0.5 block text-xs text-ink/55">
                        {detail.note}
                      </span>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center gap-3 text-xs text-ink/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest/30" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
              </span>
              Currently taking on two new projects for Q3.
            </div>
          </div>

          <ContactForm />
        </div>
      </header>

      <section className="border-b border-ink/10 bg-sage/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                What happens next
              </p>
              <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                No black box. No pressure.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              You’ll know exactly what happens after you hit send — and what it
              will take to get started.
            </p>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {nextSteps.map((step, index) => (
              <div key={step.title} className="bg-paper p-6 sm:p-7">
                <span className="font-serif text-3xl text-forest/25">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              FAQ
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              Questions, answered.
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink/70">
              Still unsure about something? Email{" "}
              <a
                href="mailto:hello@afaqstudio.com"
                className="font-medium text-forest underline underline-offset-4"
              >
                hello@afaqstudio.com
              </a>{" "}
              and we’ll answer honestly.
            </p>
          </div>

          <div className="border-t border-ink/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-ink/15">
                <summary className="flex cursor-pointer items-center justify-between gap-6 py-5">
                  <span className="text-base font-medium tracking-tight text-ink">
                    {faq.question}
                  </span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-transform duration-200 group-open:rotate-45">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="max-w-xl pb-5 text-sm leading-relaxed text-ink/70">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
