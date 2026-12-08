import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected brand, product and web projects from AFAQ Studio — built with strategy, craft and measurable outcomes.",
};

export default function WorkPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
            Selected work
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[0.94] tracking-tightest text-ink">
            Work that earns its place.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            A small selection of brand, product and web projects. Each one began
            with a real business problem and ended with something the team could
            keep building on.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-ink/60">
            <span>Brand systems</span>
            <span>Product design</span>
            <span>Websites</span>
            <span>Front-end build</span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="divide-y divide-ink/10">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              className="grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:gap-16"
            >
              <Link
                href={`/work/${project.slug}`}
                className={`group block ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <ProjectArtwork
                  project={project}
                  className="aspect-[4/3] w-full shadow-card transition-transform duration-500 group-hover:-translate-y-1"
                />
              </Link>

              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
                  <span className="font-serif text-lg text-ink/30">
                    0{index + 1}
                  </span>
                  <span>
                    {project.category} · {project.year}
                  </span>
                </div>

                <h2 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl">
                  {project.title}
                </h2>

                <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70 sm:text-base">
                  {project.summary}
                </p>

                <dl className="mt-6 grid max-w-md grid-cols-2 gap-4 border-t border-ink/10 pt-5 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                      Client
                    </dt>
                    <dd className="mt-1 text-ink/80">{project.client}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                      Services
                    </dt>
                    <dd className="mt-1 text-ink/80">
                      {project.services.slice(0, 2).join(", ")}
                    </dd>
                  </div>
                </dl>

                <Link
                  href={`/work/${project.slug}`}
                  className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="border-t border-ink/10 bg-sage/35">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              Your project next
            </p>
            <h2 className="mt-2 max-w-xl text-balance font-serif text-3xl leading-tight tracking-tight text-ink sm:text-4xl">
              Have a problem worth solving properly?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
          >
            Start a conversation
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
