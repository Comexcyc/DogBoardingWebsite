"use client";

import Link from "next/link";
import { useCallback, useState } from "react";

const inputClass =
  "w-full rounded-xl border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] shadow-sm transition placeholder:text-[var(--color-ink-muted)]/70 focus:border-[var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-accent)_25%,transparent)]";

const labelClass =
  "mb-1.5 block text-sm font-medium text-[var(--color-ink)]";

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  const onSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    // Template: replace with Server Action, Resend, Formspree, etc.
    if (process.env.NODE_ENV === "development") {
      console.info("[booking template]", Object.fromEntries(data.entries()));
    }
    await new Promise((r) => setTimeout(r, 650));
    setPending(false);
    setSubmitted(true);
    form.reset();
  }, []);

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-accent-soft)]/40 p-8 text-center shadow-sm">
        <p className="text-3xl" aria-hidden>
          🐶
        </p>
        <h2 className="font-display mt-4 text-2xl font-semibold text-[var(--color-ink)]">
          Request received
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)]">
          This page is a template: submissions are not emailed yet. Hook the
          form up to your inbox or booking tool when you are ready to go live.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-accent-hover)]"
          >
            Send another request
          </button>
          <Link
            href="/"
            className="rounded-full border border-[var(--color-border)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-surface)]"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-10 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm sm:p-10"
    >
      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-semibold text-[var(--color-ink)]">
          Your contact
        </legend>
        <p className="text-sm text-[var(--color-ink-muted)]">
          We&apos;ll use this to confirm dates and send a meet &amp; greet link.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="ownerName" className={labelClass}>
              Full name <span className="text-red-600">*</span>
            </label>
            <input
              id="ownerName"
              name="ownerName"
              type="text"
              required
              autoComplete="name"
              className={inputClass}
              placeholder="Jordan Rivera"
            />
          </div>
          <div>
            <label htmlFor="email" className={labelClass}>
              Email <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              className={inputClass}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="phone" className={labelClass}>
              Phone <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className={inputClass}
              placeholder="(619) 555-0199"
            />
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-semibold text-[var(--color-ink)]">
          About your dog
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="dogName" className={labelClass}>
              Dog&apos;s name <span className="text-red-600">*</span>
            </label>
            <input
              id="dogName"
              name="dogName"
              type="text"
              required
              className={inputClass}
              placeholder="Mochi"
            />
          </div>
          <div>
            <label htmlFor="dogBreed" className={labelClass}>
              Breed / mix
            </label>
            <input
              id="dogBreed"
              name="dogBreed"
              type="text"
              className={inputClass}
              placeholder="Lab mix"
            />
          </div>
          <div>
            <label htmlFor="dogAge" className={labelClass}>
              Age (years)
            </label>
            <input
              id="dogAge"
              name="dogAge"
              type="text"
              inputMode="decimal"
              className={inputClass}
              placeholder="e.g. 2"
            />
          </div>
          <div>
            <label htmlFor="dogSize" className={labelClass}>
              Size
            </label>
            <select id="dogSize" name="dogSize" className={inputClass}>
              <option value="">Select…</option>
              <option value="small">Small (under 25 lb)</option>
              <option value="medium">Medium (25–55 lb)</option>
              <option value="large">Large (56+ lb)</option>
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="font-display text-lg font-semibold text-[var(--color-ink)]">
          Stay details
        </legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="serviceType" className={labelClass}>
              Service <span className="text-red-600">*</span>
            </label>
            <select
              id="serviceType"
              name="serviceType"
              required
              className={inputClass}
              defaultValue=""
            >
              <option value="" disabled>
                Choose a service…
              </option>
              <option value="boarding">Overnight boarding</option>
              <option value="daycare">Daycare</option>
              <option value="meet-greet">Meet &amp; greet only</option>
              <option value="boarding-daycare">Boarding + daycare</option>
            </select>
          </div>
          <div>
            <label htmlFor="checkIn" className={labelClass}>
              Preferred check-in
            </label>
            <input
              id="checkIn"
              name="checkIn"
              type="date"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="checkOut" className={labelClass}>
              Preferred check-out
            </label>
            <input
              id="checkOut"
              name="checkOut"
              type="date"
              className={inputClass}
            />
          </div>
        </div>
        <div>
          <label htmlFor="notes" className={labelClass}>
            Notes for our team
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            className={`${inputClass} resize-y min-h-[108px]`}
            placeholder="Medications, separation anxiety, favorite toys, pickup window, anything we should know…"
          />
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[var(--color-ink-muted)]">
          By sending this form you agree to be contacted about your request.
          This demo does not store your data on a server.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--color-accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending ? "Sending…" : "Submit request"}
          {!pending && <span aria-hidden>✨</span>}
        </button>
      </div>
    </form>
  );
}
