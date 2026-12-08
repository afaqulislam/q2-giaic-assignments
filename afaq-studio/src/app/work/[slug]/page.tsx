import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/Icons";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { getProject, projects } from "@/lib/projects";

type ProjectPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProject(params.slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(index + 1) % projects.length];
  const initials = project.quote.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <>
      <div className="border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-ink/60">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/work" className="transition-colors hover:text-forest">
                  Work
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink/80">
                {project.title}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <header className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-4 text-balance font-serif text-[clamp(3.2rem,7vw,6rem)] leading-[0.92] tracking-tightest text-ink">
              {project.title}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
              {project.summary}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-5 border-t border-ink/10 pt-5 text-sm lg:border-t-0 lg:pt-0">
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                Client
              </dt>
              <dd className="mt-1 text-ink/80">{project.client}</dd>
            </div>
            <div>
              <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                Year
              </dt>
              <dd className="mt-1 text-ink/80">{project.year}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/55">
                Services
              </dt>
              <dd>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full border border-ink/15 px-3 py-1 text-[10px] uppercase tracking-[0.12em] text-ink/65"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
        <ProjectArtwork
          project={project}
          className="aspect-[16/10] w-full shadow-card sm:aspect-[2/1]"
        />
      </div>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
              The brief
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink">
              What needed to change.
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-ink/75 sm:text-lg">
            {project.challenge}
          </p>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-sage/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.55fr_1.45fr] lg:gap-20">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                Approach
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight text-ink">
                How we got there.
              </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-3">
              {project.approach.map((step, stepIndex) => (
                <div key={step.title}>
                  <span className="font-serif text-2xl text-forest/35">
                    0{stepIndex + 1}
                  </span>
                  <h3 className="mt-3 text-base font-medium tracking-tight text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest text-paper">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
            Outcome
          </p>

          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {project.results.map((result) => (
              <div key={result.label} className="border-t border-paper/15 pt-5">
                <p className="font-serif text-4xl text-paper sm:text-5xl">
                  {result.value}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-paper/60">
                  {result.label}
                </p>
              </div>
            ))}
          </div>

          <figure className="mt-14 border-t border-paper/15 pt-10">
            <blockquote className="max-w-4xl text-balance font-serif text-2xl leading-[1.2] text-paper sm:text-3xl md:text-4xl">
              “{project.quote.text}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-xs font-semibold text-ink">
                {initials}
              </span>
              <div>
                <p className="text-sm font-medium text-paper">
                  {project.quote.name}
                </p>
                <p className="text-xs text-paper/60">{project.quote.role}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
                Next project
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-none tracking-tight text-ink sm:text-5xl">
                {nextProject.title}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
                {nextProject.tagline}
              </p>
              <Link
                href={`/work/${nextProject.slug}`}
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest"
              >
                View case study
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <Link href={`/work/${nextProject.slug}`} className="group block">
              <ProjectArtwork
                project={nextProject}
                className="aspect-[16/10] w-full shadow-card transition-transform duration-500 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
