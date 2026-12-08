import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "Every page on the AFAQ Studio site, plus the short version of our privacy and terms.",
};

const pages = [
  {
    href: "/",
    label: "Home",
    description: "The studio, selected work and how we operate.",
  },
  {
    href: "/work",
    label: "Work",
    description: "Brand, product and web case studies.",
  },
  {
    href: "/about",
    label: "Studio",
    description: "The team, the values and the short history.",
  },
  {
    href: "/contact",
    label: "Contact",
    description: "Start a project or ask a direct question.",
  },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/afaqulislam" },
  { label: "GitHub", href: "https://github.com/afaqulislam" },
  { label: "Dribbble", href: "https://dribbble.com/afaqulislam" },
];

export default function FooterPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden border-b border-ink/10">
        <div className="absolute inset-0 -z-10 bg-grid opacity-60" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-moss">
            Sitemap
          </p>
          <h1 className="mt-4 max-w-4xl text-balance font-serif text-[clamp(2.9rem,6.4vw,5.4rem)] leading-[0.94] tracking-tightest text-ink">
            Every page, <em className="text-forest">one place.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            A clear map of the site — plus the short version of how we handle
            privacy and terms. Nothing hidden, nothing broken.
          </p>
        </div>
      </header>

      <section className="border-b border-ink/10">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
                Main pages
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {pages.map((page) => (
                  <Link
                    key={page.href}
                    href={page.href}
                    className="group rounded-2xl border border-ink/10 bg-white/40 p-5 transition-colors hover:border-forest/30 hover:bg-white/70"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-base font-medium tracking-tight text-ink">
                          {page.label}
                        </h2>
                        <p className="mt-1 text-sm leading-relaxed text-ink/65">
                          {page.description}
                        </p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/35 transition-colors group-hover:text-forest" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
                Case studies
              </p>
              <ul className="mt-5 border-t border-ink/15">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group flex items-center justify-between gap-4 border-b border-ink/15 py-4"
                    >
                      <span>
                        <span className="block text-base font-medium text-ink">
                          {project.title}
                        </span>
                        <span className="text-xs text-ink/55">
                          {project.category}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink/35 transition-colors group-hover:text-forest" />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-10 text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
                Elsewhere
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-4 py-2 text-xs text-ink/70 transition-colors hover:border-forest/40 hover:text-forest"
                    >
                      {social.label}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-10 rounded-2xl bg-forest p-5 text-paper">
                <p className="text-[10px] uppercase tracking-[0.18em] text-accent">
                  Direct line
                </p>
                <a
                  href="mailto:hello@afaqstudio.com"
                  className="mt-2 block text-sm font-medium text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:text-accent"
                >
                  hello@afaqstudio.com
                </a>
                <a
                  href="tel:+923001234567"
                  className="mt-1 block text-sm text-paper/70 transition-colors hover:text-accent"
                >
                  +92 300 1234567
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-sage/35">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-moss">
            The fine print
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <article id="privacy" className="scroll-mt-24">
              <h2 className="font-serif text-3xl tracking-tight text-ink">
                Privacy, in plain language.
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/70">
                <p>
                  This site does not run analytics, advertising cookies or
                  third-party trackers. If you send a message through the
                  contact form, the details are used only to respond to your
                  enquiry. They are not sold or shared.
                </p>
                <p>
                  You can ask for your message to be deleted at any time by
                  emailing{" "}
                  <a
                    href="mailto:hello@afaqstudio.com"
                    className="font-medium text-forest underline underline-offset-4"
                  >
                    hello@afaqstudio.com
                  </a>
                  .
                </p>
              </div>
            </article>

            <article id="terms" className="scroll-mt-24">
              <h2 className="font-serif text-3xl tracking-tight text-ink">
                Terms, without the fog.
              </h2>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/70">
                <p>
                  The content on this site is provided for portfolio and
                  informational purposes. Project names, roles and outcomes are
                  presented as representative case studies.
                </p>
                <p>
                  All trademarks remain the property of their respective owners.
                  Please don’t reuse the site’s design or copy without
                  permission. Last updated December 2026.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
