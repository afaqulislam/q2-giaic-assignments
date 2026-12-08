"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check } from "@/components/Icons";

type Fields = {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budget: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = {
  name: "",
  email: "",
  company: "",
  projectType: "",
  budget: "",
  message: "",
};

const baseField =
  "mt-2 w-full rounded-xl border bg-paper/50 px-3.5 py-3 text-sm text-ink placeholder:text-ink/35 transition-colors focus:border-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest/20";

function fieldClass(hasError: boolean) {
  return `${baseField} ${hasError ? "border-red-400" : "border-ink/15"}`;
}

export function ContactForm() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [submitError, setSubmitError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  function update<K extends keyof Fields>(key: K, value: string) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function validate() {
    const nextErrors: Errors = {};

    if (fields.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!fields.projectType) {
      nextErrors.projectType = "Choose a project type.";
    }

    if (fields.message.trim().length < 10) {
      nextErrors.message = "Tell us a little more — at least 10 characters.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmittedName(fields.name.trim().split(/\s+/)[0] || "there");
      setStatus("sent");
    } catch {
      setStatus("idle");
      setSubmitError(
        "Something went wrong sending your message. Please email hello@afaqstudio.com instead."
      );
    }
  }

  function resetForm() {
    setFields(initialFields);
    setErrors({});
    setSubmitError("");
    setSubmittedName("");
    setStatus("idle");
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-forest/15 bg-white/70 p-6 shadow-card sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-forest text-paper">
          <Check className="h-5 w-5" />
        </span>
        <h2 className="mt-6 font-serif text-3xl tracking-tight text-ink">
          Thanks, {submittedName}.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/70">
          Your message is in. We’ll reply within two business days. If it’s
          urgent, email{" "}
          <a
            href="mailto:hello@afaqstudio.com"
            className="font-medium text-forest underline underline-offset-4"
          >
            hello@afaqstudio.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-ink/5"
        >
          Send another message
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-white/70 p-6 shadow-card sm:p-8">
      <div className="border-b border-ink/10 pb-5">
        <h2 className="font-serif text-2xl tracking-tight text-ink">
          Project enquiry
        </h2>
        <p className="mt-1 text-xs text-ink/60">
          A few details help us reply with something useful.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="text-xs font-medium text-ink/75"
            >
              Name <span className="text-moss">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Afaq Ul Islam"
              value={fields.name}
              onChange={(event) => update("name", event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={fieldClass(Boolean(errors.name))}
            />
            {errors.name ? (
              <p id="contact-name-error" className="mt-1.5 text-xs text-red-600">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="text-xs font-medium text-ink/75"
            >
              Email <span className="text-moss">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={fields.email}
              onChange={(event) => update("email", event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={fieldClass(Boolean(errors.email))}
            />
            {errors.email ? (
              <p id="contact-email-error" className="mt-1.5 text-xs text-red-600">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="text-xs font-medium text-ink/75"
          >
            Company <span className="font-normal text-ink/45">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Company or project name"
            value={fields.company}
            onChange={(event) => update("company", event.target.value)}
            className={fieldClass(false)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-project-type"
              className="text-xs font-medium text-ink/75"
            >
              Project type <span className="text-moss">*</span>
            </label>
            <select
              id="contact-project-type"
              name="projectType"
              value={fields.projectType}
              onChange={(event) => update("projectType", event.target.value)}
              aria-invalid={Boolean(errors.projectType)}
              aria-describedby={
                errors.projectType ? "contact-project-type-error" : undefined
              }
              className={fieldClass(Boolean(errors.projectType))}
            >
              <option value="" disabled>
                Select a project type
              </option>
              <option value="Brand & identity">Brand &amp; identity</option>
              <option value="Website">Website</option>
              <option value="Product design">Product design</option>
              <option value="Development">Development</option>
              <option value="Something else">Something else</option>
            </select>
            {errors.projectType ? (
              <p
                id="contact-project-type-error"
                className="mt-1.5 text-xs text-red-600"
              >
                {errors.projectType}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="contact-budget"
              className="text-xs font-medium text-ink/75"
            >
              Budget <span className="font-normal text-ink/45">(optional)</span>
            </label>
            <select
              id="contact-budget"
              name="budget"
              value={fields.budget}
              onChange={(event) => update("budget", event.target.value)}
              className={fieldClass(false)}
            >
              <option value="">Not sure yet</option>
              <option value="Under $5k">Under $5k</option>
              <option value="$5k – $15k">$5k – $15k</option>
              <option value="$15k – $40k">$15k – $40k</option>
              <option value="$40k+">$40k+</option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="text-xs font-medium text-ink/75"
          >
            What are you building? <span className="text-moss">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Tell us about the project, the problem, and what a good outcome looks like."
            value={fields.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className={`${fieldClass(Boolean(errors.message))} resize-y`}
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1.5 text-xs text-red-600">
              {errors.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
          >
            {submitError}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <p className="text-center text-[11px] text-ink/55">
          We reply within two business days. No newsletters, no nonsense.
        </p>
      </form>
    </div>
  );
}
