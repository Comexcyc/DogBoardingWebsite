import Link from "next/link";

const nav = [
  { href: "/#services", label: "Services" },
  { href: "/#safety", label: "Safety" },
  { href: "/#area", label: "San Diego" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_92%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display flex shrink-0 items-center gap-2 text-base font-semibold tracking-tight text-[var(--color-ink)] sm:text-lg"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-lg leading-none sm:h-9 sm:w-9"
            aria-hidden
          >
            🐾
          </span>
          <span>
            Pacific Paws<span className="text-[var(--color-accent)]">.</span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-6 md:flex md:flex-1 md:justify-center"
          aria-label="Primary"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--color-ink-muted)] transition-colors hover:text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/booking"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[var(--color-accent-hover)] sm:px-4 sm:text-sm"
        >
          Book a stay
          <span aria-hidden>✨</span>
        </Link>
      </div>
      <nav
        className="flex border-t border-[var(--color-border)] bg-[color-mix(in_srgb,var(--color-surface)_95%,transparent)] px-4 py-2 backdrop-blur-md md:hidden"
        aria-label="Primary mobile"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
