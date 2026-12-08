import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "AFAQ Studio is a small, senior digital studio led by Afaq Ul Islam — working on brand, product and web projects for ambitious teams.",
};

const facts = [
  { label: "Founded", value: "2023" },
  { label: "Team", value: "3 people" },
  { label: "Based", value: "Karachi, PK" },
  { label: "Focus", value: "Brand, product, web" },
];

const values = [
  {
    title: "Clarity over cleverness",
    body: "The best interface is the one that makes the next step obvious. We optimise for understanding, not decoration.",
  },
  {
    title: "Craft is a habit",
    body: "Quality is not a final pass. It is a thousand small decisions made consistently, from the grid to the microcopy.",
  },
  {
    title: "Candor builds trust",
    body: "We say what we think, early. A clear no is more useful than a polite maybe — and much cheaper in the long run.",
  },
  {
    title: "Care in the details",
    body: "Performance, accessibility and edge cases are part of the design, not an afterthought bolted on at the end.",
  },
];

const team = [
  {
    name: "Afaq Ul Islam",
    role: "Founder & Design Lead",
    bio: "Strategy, product design and the last ten percent. Leads every engagement from first call to launch.",
    initials: "AU",
    tone: "bg-forest text-paper",
  },
  {
    name: "Mina Qureshi",
    role: "Product Designer",
    bio: "Research, interaction and design systems. Turns messy user insight into flows that feel inevitable.",
    initials: "MQ",
    tone: "bg-clay text-ink",
  },
  {
    name: "Daniel Okafor",
    role: "Engineer",
    bio: "Next.js, accessibility and performance. Builds the thing properly so it can keep growing after handoff.",
    initials: "DO",
    tone: "bg-sage text-forest",
  },
];

const milestones = [
  {
    year: "2023",
    body: "AFAQ Studio opens with one client and a stubborn belief in doing fewer things well.",
  },
  {
    year: "2024",
    body: "First product engagements. The studio grows to three people and ships twelve projects.",
  },
  {
    year: "2025",
    body: "Brand and product work for Meridian and Lumen. Forty-eight launches since day one.",
  },
  {
    year: "2026",
    body: "Booking selective projects for Q3. Still small, still senior, still allergic to noise.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden="true" />
        <div
          className="absolute -left-24 top-16 -z-10 h-64 w-64 rounded-full bg-accent/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
            The studio
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-[clamp(3rem,6.6vw,5.8rem)] leading-[0.93] tracking-tightest text-ink">
            Small by design. <em className="text-forest">Senior by default.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            AFAQ Studio is an independent digital studio led by Afaq Ul Islam.
            We partner with ambitious teams on brand, product and web work that
            has to perform — not just look good in a case study.
          </p>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-ink/55">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink/85">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              Our story
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              Fewer projects. More attention.
            </h2>
          </div>

          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-ink/75 sm:text-lg">
            <p>
              AFAQ Studio began in 2023 with a simple bet: clients would rather
              work with a small, senior team than a large one with layers. So we
              kept the studio deliberately small and the work deliberately
              focused.
            </p>
            <p>
              Since then we’ve helped teams in fintech, energy and research turn
              fuzzy ideas into products people understand. Some engagements are
              a brand and a site; others are a full product build. The common
              thread is a preference for clarity over noise.
            </p>
            <p>
              We work in short, honest cycles. You see the work early, you give
              feedback directly to the people making it, and nothing gets lost
              in translation.
            </p>

            <blockquote className="mt-10 border-l-2 border-forest pl-6">
              <p className="font-serif text-2xl leading-snug text-ink sm:text-3xl">
                “Good work happens when the people deciding are the people
                making.”
              </p>
              <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-ink/55">
                Afaq Ul Islam — Founder
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-sage/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                What we believe
              </p>
              <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                Four things we don’t compromise on.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              Principles are only useful when they change decisions. These are
              the ones we use when a project gets hard.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {values.map((value, index) => (
              <div key={value.title} className="bg-paper p-6 sm:p-8">
                <span className="font-serif text-3xl text-forest/25">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/70">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                The team
              </p>
              <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                Small enough to care. Experienced enough to ship.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              You work directly with the people doing the work. For specialist
              needs, we bring in a trusted network of researchers, writers and
              motion designers.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {team.map((person) => (
              <article
                key={person.name}
                className="rounded-2xl border border-ink/10 bg-white/40 p-6 shadow-card"
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full text-sm font-semibold ${person.tone}`}
                  aria-hidden="true"
                >
                  {person.initials}
                </span>
                <h3 className="mt-5 text-base font-semibold tracking-tight text-ink">
                  {person.name}
                </h3>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-moss">
                  {person.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  {person.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              Milestones
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              A short history.
            </h2>
          </div>

          <ol className="border-t border-ink/15">
            {milestones.map((milestone) => (
              <li
                key={milestone.year}
                className="grid gap-3 border-b border-ink/15 py-6 sm:grid-cols-[6rem_1fr] sm:gap-6"
              >
                <span className="font-serif text-2xl text-forest">
                  {milestone.year}
                </span>
                <p className="max-w-lg text-sm leading-relaxed text-ink/70 sm:text-base">
                  {milestone.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
