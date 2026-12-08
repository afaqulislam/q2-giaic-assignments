"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check } from "@/components/Icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">(
    "idle"
  );
  const [message, setMessage] = useState("Enter a valid email address.");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = email.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setMessage("Enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        setMessage(data?.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");
      setEmail("");
    } catch {
      setMessage("Network error. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className="mt-3 flex items-center gap-2 text-sm text-accent"
      >
        <Check className="h-4 w-4" />
        You’re on the list. Talk soon.
      </p>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} noValidate className="mt-3 flex items-center gap-2">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setStatus("idle");
          }}
          aria-invalid={status === "error"}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          className="h-11 w-full rounded-full border border-paper/20 bg-paper/5 px-4 text-sm text-paper placeholder:text-paper/35 focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          aria-label="Subscribe to studio notes"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition-colors hover:bg-paper disabled:cursor-wait disabled:opacity-60"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {status === "error" ? (
        <p id="newsletter-error" role="alert" className="mt-2 text-xs text-accent">
          {message}
        </p>
      ) : null}
    </div>
  );
}
