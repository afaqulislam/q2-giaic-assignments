import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import type { Project } from "@/lib/projects";

type ProjectCardProps = {
  project: Project;
  className?: string;
};

export function ProjectCard({ project, className = "" }: ProjectCardProps) {
  return (
    <article className={`group ${className}`}>
      <Link href={`/work/${project.slug}`} className="block">
        <ProjectArtwork
          project={project}
          className="aspect-[4/3] w-full shadow-card transition-transform duration-500 group-hover:-translate-y-1"
        />

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-2 font-serif text-3xl tracking-tight text-ink">
              {project.title}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/70">
              {project.tagline}
            </p>
            <p className="mt-3 text-xs text-ink/60">
              <span className="font-semibold text-forest">{project.metric}</span>{" "}
              {project.metricLabel}
            </p>
          </div>

          <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 text-ink transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-paper">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}
