import type { Metadata } from "next";
import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a stay | Pacific Paws",
  description:
    "Request dog boarding or daycare in San Diego. Share your contact details, your dog’s profile, and preferred dates.",
};

export default function BookingPage() {
  return (
    <main className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-accent)] transition hover:text-[var(--color-accent-hover)]"
        >
          <span aria-hidden>←</span>
          Back to home
        </Link>
        <header className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-accent)]">
            <span aria-hidden>🐾 </span>Booking request
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Tell us about you and your pup
          </h1>
          <p className="mt-4 text-[var(--color-ink-muted)]">
            Fill in what you know today—we&apos;ll follow up to confirm
            availability and schedule a meet &amp; greet if it&apos;s a fit.
          </p>
        </header>
        <div className="mt-10">
          <BookingForm />
        </div>
      </div>
    </main>
  );
}
