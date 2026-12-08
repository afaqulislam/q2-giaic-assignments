import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Spark } from "@/components/Icons";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  description:
    "AFAQ Studio is an independent digital studio designing and building brands, websites and products for ambitious teams.",
};

const partners = ["Meridian", "Lumen", "Fieldnote", "Northwind", "Kite", "Arcadia"];

const services = [
  {
    title: "Brand & identity",
    description:
      "Positioning, naming and visual systems that give a company a clear voice and a reason to be remembered.",
    tags: ["Strategy", "Identity", "Guidelines"],
  },
  {
    title: "Web design",
    description:
      "Marketing sites that are fast, accessible and built to turn attention into action — not just applause.",
    tags: ["UX", "UI", "Next.js"],
  },
  {
    title: "Product design",
    description:
      "End-to-end product work, from the first flow to a design system the team can grow with.",
    tags: ["Research", "Flows", "Design systems"],
  },
  {
    title: "Development",
    description:
      "Production front-end builds with performance budgets, thoughtful motion and a clean handoff.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
];

const process = [
  {
    title: "Listen",
    body: "A focused discovery week: interviews, an audit and a shared definition of what success actually looks like.",
  },
  {
    title: "Frame",
    body: "We turn the noise into a clear brief, scope and measurable outcomes before anything gets designed.",
  },
  {
    title: "Make",
    body: "Weekly design sprints, working prototypes and real feedback loops. No big reveal, no surprises.",
  },
  {
    title: "Launch",
    body: "We build, test and ship together, then stay close for the first weeks of real-world use.",
  },
];

const stats = [
  { value: "48+", label: "Launches" },
  { value: "4.9/5", label: "Client rating" },
  { value: "92%", label: "Repeat work" },
  { value: "6", label: "Countries" },
];

export default function HomePage() {
  const featureQuote = projects[0].quote;
  const initials = featureQuote.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 -z-10 bg-grid opacity-70" aria-hidden="true" />
        <div
          className="absolute -right-24 top-8 -z-10 h-72 w-72 rounded-full bg-accent/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="animate-rise">
            <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest/30" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
              </span>
              Independent design studio — est. 2023
            </div>

            <h1 className="mt-7 text-balance font-serif text-[clamp(3.1rem,7.2vw,6.5rem)] leading-[0.92] tracking-tightest text-ink">
              Digital products with a{" "}
              <em className="text-forest">point of view.</em>
            </h1>

            <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              We’re a small, senior team helping ambitious companies turn complex
              ideas into brands, websites and products people actually enjoy
              using.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
              >
                See selected work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink/40 hover:bg-ink/5"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <p className="mt-6 text-xs text-ink/60">
              Currently booking Q1 2027 · Remote, worldwide
            </p>
          </div>

          <div
            className="relative animate-rise lg:pl-4"
            style={{ animationDelay: "120ms" }}
          >
            <div
              className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-forest/10 blur-xl"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-3xl bg-forest p-5 text-paper shadow-lift sm:p-6">
              <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />

              <div className="relative">
                <div className="flex items-center justify-between border-b border-paper/10 pb-4">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-paper/55">
                    Studio index
                  </span>
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Two slots open
                  </span>
                </div>

                <div className="mt-2 divide-y divide-paper/10">
                  {projects.map((project, index) => (
                    <Link
                      key={project.slug}
                      href={`/work/${project.slug}`}
                      className="group flex items-center gap-4 py-4"
                    >
                      <span className="font-serif text-2xl text-paper/35">
                        0{index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-base font-medium text-paper">
                          {project.title}
                        </span>
                        <span className="mt-0.5 block truncate text-[10px] uppercase tracking-[0.16em] text-paper/45">
                          {project.category}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-paper/35 transition-colors group-hover:text-accent" />
                    </Link>
                  ))}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-paper/10 pt-5">
                  <div>
                    <p className="font-serif text-3xl">48+</p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-paper/50">
                      Launches
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl">
                      4.9<span className="text-base text-paper/50">/5</span>
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-paper/50">
                      Client rating
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-paper/5 p-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-ink">
                    <Spark className="h-4 w-4" />
                  </span>
                  <p className="text-xs leading-relaxed text-paper/65">
                    Independent, senior-led, and small on purpose.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Selected clients" className="border-b border-ink/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:gap-10 sm:px-8">
          <p className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {partners.map((partner) => (
              <span key={partner} className="font-serif text-xl text-ink/45 sm:text-2xl">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-24 border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                Selected work
              </p>
              <h2 className="mt-3 max-w-xl text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                Projects built to earn their place.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-sm font-medium text-forest"
            >
              All projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 sm:gap-12 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-sage/35">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              What we do
            </p>
            <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
              A senior team, built around the work.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 sm:text-base">
              No layers, no hand-offs. You work directly with the people
              designing and building your product — from the first conversation
              to the final deploy.
            </p>
            <Link
              href="/about"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest"
            >
              More about the studio
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <ol className="border-t border-ink/15">
            {services.map((service, index) => (
              <li key={service.title} className="border-b border-ink/15">
                <div className="group grid gap-4 py-7 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
                  <span className="font-serif text-xl text-ink/35 transition-colors group-hover:text-forest">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-medium tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/70">
                      {service.description}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-ink/15 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-ink/60"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                How we work
              </p>
              <h2 className="mt-3 text-balance font-serif text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl">
                Four steps. No mystery.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-ink/70">
              A simple, senior process designed to keep momentum high and
              surprises low. You always know what is happening and why.
            </p>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <div key={step.title} className="bg-paper p-6 sm:p-7">
                <span className="font-serif text-4xl text-forest/25">
                  0{index + 1}
                </span>
                <h3 className="mt-6 text-lg font-medium tracking-tight text-ink">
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

      <section className="bg-forest text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
                Kind words
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-paper/15 pt-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl text-paper sm:text-4xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-paper/55">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <figure>
              <blockquote className="text-balance font-serif text-3xl leading-[1.12] text-paper sm:text-4xl md:text-5xl">
                “{featureQuote.text}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-sm font-semibold text-ink">
                  {initials}
                </span>
                <div>
                  <p className="text-sm font-medium text-paper">
                    {featureQuote.name}
                  </p>
                  <p className="text-xs text-paper/60">{featureQuote.role}</p>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
