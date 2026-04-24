import Link from "next/link";

function IconShield({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function IconHome({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function IconUsers({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function IconSun({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function HeroDecoration() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <span className="cute-float absolute top-[22%] left-[6%] select-none text-3xl opacity-[0.14] sm:text-4xl">
        🐾
      </span>
      <span className="cute-float-delayed absolute top-[30%] right-[10%] select-none text-2xl opacity-[0.12] sm:text-3xl">
        🦴
      </span>
      <span className="cute-float absolute top-[12%] right-[16%] select-none text-2xl opacity-[0.1] sm:text-3xl">
        🐕
      </span>
      <span className="cute-float-delayed absolute bottom-[26%] left-[10%] select-none text-2xl opacity-[0.11]">
        ⭐
      </span>
    </div>
  );
}

const trustItems = [
  {
    title: "Vaccination verified",
    body: "Up-to-date records for every guest before check-in.",
    Icon: IconShield,
  },
  {
    title: "Small-group care",
    body: "Limited capacity so every dog gets attention, not a crowd.",
    Icon: IconUsers,
  },
  {
    title: "Home-style setting",
    body: "Calm spaces, cozy bedding, and predictable daily routines.",
    Icon: IconHome,
  },
  {
    title: "Supervised routines",
    body: "Structured play, rest, meals, and potty breaks—never alone outside.",
    Icon: IconSun,
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-wash relative overflow-hidden border-b border-[var(--color-border)]">
        <HeroDecoration />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <p className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-[var(--color-accent)] uppercase">
            <span aria-hidden>🌴</span>
            <span>San Diego dog boarding</span>
            <span aria-hidden>🐾</span>
          </p>
          <h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            A modern stay that feels safe, calm, and a little like home.{" "}
            <span className="inline-block" aria-hidden>
              🏠
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--color-ink-muted)]">
            Overnight boarding and daycare for dogs who thrive on gentle
            structure, clear boundaries, and caregivers who treat your pet like
            family.
          </p>
          <p
            className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-base opacity-80"
            aria-hidden
          >
            <span>🐾</span>
            <span className="text-[var(--color-ink-muted)]">·</span>
            <span>🐕</span>
            <span className="text-[var(--color-ink-muted)]">·</span>
            <span>🎾</span>
            <span className="text-[var(--color-ink-muted)]">·</span>
            <span>💤</span>
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[var(--color-accent-hover)]"
            >
              Book a stay
              <span aria-hidden>🐶</span>
            </Link>
            <a
              href="#safety"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-border)] bg-white/80 px-6 py-3 text-sm font-semibold text-[var(--color-ink)] backdrop-blur transition hover:border-[var(--color-accent)]/40 hover:bg-white"
            >
              How we keep dogs safe
              <span aria-hidden>🛡️</span>
            </a>
          </div>
          <dl className="mt-14 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--color-border)] bg-white/70 p-5 shadow-sm backdrop-blur">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                <span aria-hidden>🏡 </span>Capacity
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-[var(--color-ink)]">
                Small by design
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] bg-white/70 p-5 shadow-sm backdrop-blur">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                <span aria-hidden>🤝 </span>Screening
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-[var(--color-ink)]">
                Meet &amp; greet first
              </dd>
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] bg-white/70 p-5 shadow-sm backdrop-blur">
              <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                <span aria-hidden>📸 </span>Updates
              </dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-[var(--color-ink)]">
                Photo check-ins
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        id="services"
        className="border-b border-[var(--color-border)] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              <span className="mr-2 inline-block" aria-hidden>
                🐕‍🦺
              </span>
              Services built around your dog&apos;s day
            </h2>
            <p className="mt-4 text-[var(--color-ink-muted)]">
              Whether you need a long weekend or regular daycare, we keep groups
              compatible and energy levels balanced.
            </p>
          </div>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            <li className="relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <span
                className="pointer-events-none absolute -right-1 -bottom-2 select-none text-6xl opacity-[0.06]"
                aria-hidden
              >
                🐾
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-2xl shadow-inner">
                <span aria-hidden>🌙</span>
              </span>
              <span className="mt-4 text-sm font-semibold text-[var(--color-accent)]">
                Overnight
              </span>
              <h3 className="font-display mt-1 text-xl font-semibold text-[var(--color-ink)]">
                Boarding
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Evening wind-down, overnight monitoring, and morning routines that
                match what you do at home.
              </p>
            </li>
            <li className="relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <span
                className="pointer-events-none absolute -right-1 -bottom-2 select-none text-6xl opacity-[0.06]"
                aria-hidden
              >
                🐾
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-2xl shadow-inner">
                <span aria-hidden>🎾</span>
              </span>
              <span className="mt-4 text-sm font-semibold text-[var(--color-accent)]">
                Daytime
              </span>
              <h3 className="font-display mt-1 text-xl font-semibold text-[var(--color-ink)]">
                Daycare
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                Supervised play blocks, quiet rest between sessions, and staff
                who redirect before things get hectic.
              </p>
            </li>
            <li className="relative flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
              <span
                className="pointer-events-none absolute -right-1 -bottom-2 select-none text-6xl opacity-[0.06]"
                aria-hidden
              >
                🐾
              </span>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-2xl shadow-inner">
                <span aria-hidden>💛</span>
              </span>
              <span className="mt-4 text-sm font-semibold text-[var(--color-accent)]">
                First visit
              </span>
              <h3 className="font-display mt-1 text-xl font-semibold text-[var(--color-ink)]">
                Meet &amp; greet
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                A low-stress introduction so we learn your dog&apos;s cues, triggers,
                and favorite way to settle.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="safety"
        className="border-b border-[var(--color-border)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Safety isn&apos;t a section on the website—it&apos;s the default.{" "}
                <span className="inline-block" aria-hidden>
                  🧡
                </span>
              </h2>
              <p className="mt-4 text-[var(--color-ink-muted)]">
                We plan for the boring stuff: secure fencing, separated feeding,
                medication logs, and staff trained to read canine body language.
              </p>
              <p className="mt-3 text-sm font-medium text-[var(--color-accent)]">
                <span aria-hidden>✨ </span>
                Cozy naps, clear rules, lots of tail wags.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  "Temperament screening and slow introductions",
                  "Crate-free rest areas with escape-proof gating",
                  "Emergency vet relationships across San Diego",
                  "Detailed intake for diet, meds, and anxiety triggers",
                ].map((text) => (
                  <li key={text} className="flex gap-3 text-sm text-[var(--color-ink)]">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]"
                      aria-hidden
                    >
                      <svg
                        viewBox="0 0 12 12"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M2 6l3 3 5-6" />
                      </svg>
                    </span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {trustItems.map(({ title, body, Icon }) => (
                <article
                  key={title}
                  className="relative rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm"
                >
                  <span
                    className="pointer-events-none absolute top-4 right-4 text-lg opacity-35 select-none"
                    aria-hidden
                  >
                    🐾
                  </span>
                  <Icon className="h-9 w-9 text-[var(--color-accent)]" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-[var(--color-ink)]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="area"
        className="border-b border-[var(--color-border)] bg-[var(--color-warm)] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Proudly serving San Diego County{" "}
            <span className="inline-block" aria-hidden>
              ☀️
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-[var(--color-ink-muted)]">
            Many of our families come from La Jolla, Pacific Beach, North Park,
            Clairemont, and nearby beach cities. Tell us your neighborhood when
            you reach out—we&apos;ll confirm drive times and pick-up windows.
          </p>
          <div className="mt-10 flex flex-wrap gap-2">
            {[
              "La Jolla",
              "Pacific Beach",
              "Mission Valley",
              "North Park",
              "Clairemont",
              "Del Mar",
              "Encinitas",
            ].map((place) => (
              <span
                key={place}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-sm font-medium text-[var(--color-ink-muted)]"
              >
                <span className="opacity-80" aria-hidden>
                  📍
                </span>
                {place}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-[var(--color-accent)] px-8 py-14 text-center shadow-lg sm:px-16">
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Ready when you are{" "}
              <span className="inline-block" aria-hidden>
                🐶
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Share your travel dates, your dog&apos;s quirks, and what &quot;home&quot;
              looks like for them. We&apos;ll reply with availability and next steps.
            </p>
            <Link
              href="/booking"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[var(--color-accent)] shadow transition hover:bg-[var(--color-surface-muted)]"
            >
              Start a booking
              <span aria-hidden>👋</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
