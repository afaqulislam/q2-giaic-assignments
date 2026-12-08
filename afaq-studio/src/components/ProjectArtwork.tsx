import type { Project } from "@/lib/projects";

type ProjectArtworkProps = {
  project: Project;
  className?: string;
};

export function ProjectArtwork({ project, className = "" }: ProjectArtworkProps) {
  return (
    <div
      aria-hidden="true"
      data-artwork={project.slug}
      className={`artwork-canvas relative isolate overflow-hidden rounded-2xl ${className}`}
    >
      {project.slug === "meridian" ? <MeridianArtwork /> : null}
      {project.slug === "lumen" ? <LumenArtwork /> : null}
      {project.slug === "fieldnote" ? <FieldnoteArtwork /> : null}
    </div>
  );
}

function MeridianArtwork() {
  const bars = [36, 56, 44, 68, 52, 84, 62, 94];

  return (
    <div className="absolute inset-0 bg-forest">
      <div className="absolute inset-0 bg-grid-dark" />
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-accent" />
      <div className="absolute bottom-8 left-6 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.2em] text-paper/55">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Weekly focus
      </div>

      <div className="absolute inset-[9%] flex flex-col justify-between rounded-xl bg-paper p-4 shadow-2xl">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-ink/55">
              Meridian
            </span>
            <span className="grid h-5 w-5 place-items-center rounded-full bg-forest text-[8px] font-semibold text-paper">
              M
            </span>
          </div>
          <p className="mt-4 text-2xl font-semibold tracking-tight text-ink sm:text-[1.75rem]">
            $48,290
          </p>
          <p className="text-[8px] uppercase tracking-[0.18em] text-ink/50">
            Total balance
          </p>
        </div>

        <div className="flex h-11 items-end gap-1.5">
          {bars.map((height, index) => (
            <span
              key={index}
              style={{ height: `${height}%` }}
              className={`w-full rounded-sm ${
                index === bars.length - 1 ? "bg-forest" : "bg-forest/20"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-sage/70 px-3 py-2">
          <span className="text-[8px] uppercase tracking-[0.14em] text-ink/55">
            Checking
          </span>
          <span className="text-[9px] font-semibold text-ink">+$1,240</span>
        </div>
      </div>
    </div>
  );
}

function LumenArtwork() {
  return (
    <div className="absolute inset-0 bg-clay">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute right-[12%] top-[14%] h-14 w-14 rounded-full bg-forest" />
      <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full border border-forest/20" />

      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <div className="flex items-center justify-between text-[9px] font-medium uppercase tracking-[0.2em] text-ink/55">
          <span>Brand system</span>
          <span>2025</span>
        </div>

        <p className="font-serif text-4xl leading-none tracking-tightest text-forest sm:text-5xl">
          Lumen<span className="align-super text-base">®</span>
        </p>

        <div className="flex items-end justify-between gap-4">
          <div className="flex items-end gap-1">
            <span className="h-5 w-2 bg-forest" />
            <span className="h-7 w-2 bg-forest/65" />
            <span className="h-9 w-2 bg-forest/35" />
          </div>
          <span className="text-[9px] uppercase tracking-[0.18em] text-ink/55">
            Light, made clear.
          </span>
        </div>
      </div>
    </div>
  );
}

function FieldnoteArtwork() {
  const rows = [
    { label: "Research synthesis", meta: "12" },
    { label: "Interview notes", meta: "→" },
    { label: "Insight library", meta: "→" },
  ];

  return (
    <div className="absolute inset-0 bg-sage">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-paper/70 blur-2xl" />

      <div
        className="absolute inset-[9%] flex flex-col justify-between overflow-hidden rounded-xl bg-paper p-[1em] shadow-2xl"
        style={{ fontSize: "clamp(8px, 4.9cqmin, 15px)" }}
      >
        <div className="flex items-center justify-between border-b border-ink/10 pb-[0.45em]">
          <span className="text-[0.95em] font-semibold uppercase tracking-[0.22em] text-ink/55">
            Fieldnote
          </span>
          <span className="flex gap-[0.35em]">
            <span className="h-[0.18em] w-[0.18em] rounded-full bg-forest/25" />
            <span className="h-[0.18em] w-[0.18em] rounded-full bg-forest/25" />
            <span className="h-[0.18em] w-[0.18em] rounded-full bg-forest" />
          </span>
        </div>

        <div className="space-y-[0.3em]">
          {rows.map((row, index) => (
            <div
              key={row.label}
              className={`flex items-center justify-between rounded-[0.4em] px-[0.6em] py-[0.4em] text-[0.95em] ${
                index === 0
                  ? "bg-forest text-paper"
                  : "bg-sage/60 text-ink/65"
              }`}
            >
              <span>{row.label}</span>
              <span className={index === 0 ? "text-accent" : ""}>{row.meta}</span>
            </div>
          ))}
        </div>

        <div className="flex items-end gap-[0.35em] rounded-[0.4em] border border-ink/10 px-[0.6em] pb-[0.4em] pt-[0.55em]">
          {[40, 62, 48, 76, 58, 88, 70].map((height, index) => (
            <span
              key={index}
              style={{ height: `${(height * 0.035).toFixed(3)}em` }}
              className="w-full rounded-sm bg-forest/25"
            />
          ))}
          <span className="rounded-[0.3em] bg-forest px-[0.5em] py-[0.15em] text-[0.8em] font-semibold text-paper">
            92%
          </span>
        </div>
      </div>
    </div>
  );
}
