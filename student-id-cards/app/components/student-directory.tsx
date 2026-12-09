"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { students, tracks } from "@/lib/students";
import type { SortKey } from "@/lib/types";
import StudentCard from "./student-card";
import Toaster from "./toaster";
import { BrandMark } from "./brand-mark";
import {
  ArrowUpRightIcon,
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  PrinterIcon,
  SearchIcon,
  XIcon,
} from "./icons";

const sortLabels: Record<SortKey, string> = {
  name: "Name · A to Z",
  age: "Age · youngest",
  roll: "Roll number",
};

export default function StudentDirectory() {
  const [query, setQuery] = useState("");
  const [activeTrack, setActiveTrack] = useState("all");
  const [sort, setSort] = useState<SortKey>("name");
  const [entered, setEntered] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const currentYear = now.getFullYear();
  const currentMonth = now.toLocaleString("en-US", { month: "long" });

  // Entrance animation runs once; later filter changes must not re-animate.
  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // "/" focuses search, Escape clears it.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }

      if (
        event.key === "Escape" &&
        document.activeElement === searchRef.current
      ) {
        setQuery("");
        searchRef.current?.blur();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = students.filter((student) => {
      const matchesTrack =
        activeTrack === "all" || student.track === activeTrack;
      const matchesQuery =
        q.length === 0 ||
        [
          student.name,
          student.rollNumber,
          student.track,
          student.city,
          student.center,
        ]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesTrack && matchesQuery;
    });

    return filtered.sort((a, b) => {
      if (sort === "age") return a.age - b.age;
      if (sort === "roll") return a.rollNumber.localeCompare(b.rollNumber);
      return a.name.localeCompare(b.name);
    });
  }, [query, activeTrack, sort]);

  const averageAge = Math.round(
    students.reduce((sum, student) => sum + student.age, 0) / students.length,
  );
  const isFiltered = query.trim() !== "" || activeTrack !== "all";

  function clearFilters() {
    setQuery("");
    setActiveTrack("all");
    setSort("name");
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label="GIAIC student registry">
            <span className="brand-mark">
              <BrandMark className="brand-logo" />
            </span>
            <span className="brand-copy">
              <span className="brand-name">GIAIC</span>
              <span className="brand-sub">Student Identity Cards</span>
            </span>
          </a>

          <div className="header-meta">
            <span className="header-initiative">
              Governor Sindh · Kamran Khan Tessori&apos;s Initiative
            </span>
            <span className="q2-chip" aria-hidden>
              Q2
            </span>
            <span className="header-year" suppressHydrationWarning>
              {currentYear}
            </span>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="relative mx-auto flex min-h-[100dvh] w-full max-w-[1180px] flex-col px-4 pb-14 pt-10 sm:px-6 md:pt-14"
      >
        <a href="#registry" className="skip-link">
          Skip to registry
        </a>

        <section className="reveal hero">
          <div className="hero-copy">
            <p className="eyebrow-pill">
              <span className="status-dot" aria-hidden />
              Unofficial demo registry
            </p>

            <h1 className="hero-title">
              Student <span className="hero-accent">Identity</span> Cards
            </h1>

            <p className="hero-lede">
              Student credential cards modeled on the Governor Sindh Initiative
              for Artificial Intelligence, Web 3.0 &amp; Metaverse. Search the
              demo registry, flip any card and export print-ready artwork.
            </p>
          </div>

          <dl className="stats">
            <div className="stat">
              <dt className="stat-label">Registered</dt>
              <dd className="stat-value">
                {String(students.length).padStart(2, "0")}
              </dd>
            </div>
            <div className="stat">
              <dt className="stat-label">Programs</dt>
              <dd className="stat-value">
                {String(tracks.length).padStart(2, "0")}
              </dd>
            </div>
            <div className="stat">
              <dt className="stat-label">Avg age</dt>
              <dd className="stat-value">{averageAge}</dd>
            </div>
          </dl>
        </section>

        <section id="registry" className="mt-10 scroll-mt-24">
          <div className="toolbar no-print">
            <div className="search-wrap">
              <SearchIcon className="search-icon" width={16} height={16} />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search name, roll number or city…"
                aria-label="Search students by name, roll number or city"
                className="search-input"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="search-clear"
                  aria-label="Clear search"
                >
                  <CloseIcon width={13} height={13} />
                </button>
              ) : (
                <kbd className="search-kbd" aria-hidden>
                  /
                </kbd>
              )}
            </div>

            <div
              className="chip-row"
              role="group"
              aria-label="Filter by program"
            >
              <button
                type="button"
                onClick={() => setActiveTrack("all")}
                aria-pressed={activeTrack === "all"}
                className="chip"
              >
                All programs
              </button>
              {tracks.map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setActiveTrack(track)}
                  aria-pressed={activeTrack === track}
                  className="chip"
                >
                  {track}
                </button>
              ))}
            </div>

            <div className="toolbar-tail">
              <label htmlFor="sort" className="sr-only">
                Sort students
              </label>
              <div className="select-wrap">
                <select
                  id="sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="select"
                >
                  {Object.entries(sortLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
                <span className="select-caret" aria-hidden>
                  ▾
                </span>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="primary-btn"
                title="Print the whole registry"
              >
                <PrinterIcon width={15} height={15} />
                <span className="hidden sm:inline">Print registry</span>
                <span className="sm:hidden">Print</span>
              </button>
            </div>
          </div>

          <div className="no-print mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <p
              className="text-[11px] tracking-wide text-[var(--muted)]"
              aria-live="polite"
            >
              {visible.length} of {students.length} credentials
              {isFiltered ? " · filtered" : ""}
            </p>
            {isFiltered ? (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[11px] font-medium text-[var(--brand)] underline decoration-[var(--sky)]/40 underline-offset-4 transition-colors duration-300 hover:decoration-[var(--sky)]"
              >
                Reset filters
              </button>
            ) : (
              <p className="text-[11px] text-[var(--muted)]/80">
                Press / to search · flip a card to view the reverse
              </p>
            )}
          </div>

          {visible.length > 0 ? (
            <div className="cards-grid mt-4 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visible.map((student, index) => (
                <StudentCard
                  key={student.id}
                  student={student}
                  index={index}
                  animate={!entered}
                />
              ))}
            </div>
          ) : (
            <div className="empty">
              <span className="empty-mark" aria-hidden>
                <SearchIcon width={20} height={20} />
              </span>
              <p className="mt-4 text-[15px] font-semibold text-[var(--ink)]">
                No credentials match your filters
              </p>
              <p className="mt-1.5 text-[12.5px] text-[var(--muted)]">
                Try another search term or program.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="secondary-btn mt-5"
              >
                <ArrowUpRightIcon width={14} height={14} />
                Clear filters
              </button>
            </div>
          )}
        </section>

        <footer className="site-footer mt-auto pt-16">
          <div className="footer-inner">
            <div className="footer-brand">
              <span className="footer-mark">
                <BrandMark className="footer-logo" />
              </span>
              <div>
                <p className="footer-org">
                  Governor Sindh Initiative for Artificial Intelligence, Web 3.0
                  &amp; Metaverse
                </p>
                <p className="footer-note" suppressHydrationWarning>
                  Designed &amp; developed by{" "}
                  <span className="font-semibold text-[var(--ink)]">
                    Afaq Ul Islam
                  </span>{" "}
                  · GIAIC · Next.js Assignment 04 · Q2 {currentYear}
                </p>
              </div>
            </div>
            <div className="footer-side">
              <div
                className="footer-social"
                aria-label="Afaq Ul Islam on the web"
              >
                <a
                  className="social-link"
                  href="https://www.linkedin.com/in/afaqulislam"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                >
                  <LinkedInIcon width={16} height={16} />
                </a>
                <a
                  className="social-link"
                  href="https://github.com/afaqulislam"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                >
                  <GitHubIcon width={16} height={16} />
                </a>
                <a
                  className="social-link"
                  href="https://x.com/afaqulislam707"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter) profile"
                  title="X (Twitter)"
                >
                  <XIcon width={16} height={16} />
                </a>
              </div>
              <p className="footer-disclaimer" suppressHydrationWarning>
                Unofficial demo registry for GIAIC Assignment 04. Card details
                follow the issued record format; student entries are sample
                data, not official GIAIC records. Last updated {currentMonth}{" "}
                {currentYear}.
              </p>
            </div>
          </div>
        </footer>

        <Toaster />
      </main>
    </>
  );
}
