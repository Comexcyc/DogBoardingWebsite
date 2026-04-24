import Link from "next/link";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-[var(--color-border)] bg-[var(--color-ink)] text-[var(--color-surface-muted)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              Pacific Paws <span aria-hidden>🐶</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              Home-style dog boarding for San Diego families. Small groups,
              structured routines, and care you can see.{" "}
              <span className="whitespace-nowrap" aria-hidden>
                🐾 🦴
              </span>
            </p>
            <Link
              href="/booking"
              className="mt-4 inline-flex text-sm font-semibold text-white/90 underline decoration-white/30 underline-offset-4 transition hover:text-white hover:decoration-white"
            >
              Book online →
            </Link>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Reach us
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="mailto:hello@pacificpaws.example"
                  className="hover:text-white"
                >
                  hello@pacificpaws.example
                </a>
              </li>
              <li>
                <a href="tel:+16195550123" className="hover:text-white">
                  (619) 555-0123
                </a>
              </li>
              <li className="pt-1 text-white/70">
                Serving San Diego County · By appointment
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
              Hours
            </p>
            <p className="mt-3 text-sm leading-relaxed">
              Drop-off & pick-up windows daily
              <br />
              <span className="text-white/80">7:00 a.m. – 7:00 p.m.</span>
            </p>
          </div>
        </div>
        <p className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-white/45">
          © {new Date().getFullYear()} Pacific Paws. Replace contact details with
          your own before launch.
        </p>
      </div>
    </footer>
  );
}
