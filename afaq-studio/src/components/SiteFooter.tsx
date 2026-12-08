import Link from "next/link";
import { ArrowUpRight, Spark } from "@/components/Icons";
import { CopyrightYear } from "@/components/CopyrightYear";
import { NewsletterForm } from "@/components/NewsletterForm";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/afaqulislam" },
  { label: "GitHub", href: "https://github.com/afaqulislam" },
  { label: "Dribbble", href: "https://dribbble.com/afaqulislam" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest text-paper">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 border-b border-paper/10 py-14 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-20">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-accent">
              Next opening — Q1 2027
            </p>
            <h2 className="mt-4 max-w-2xl text-balance font-serif text-4xl leading-[0.98] tracking-tight sm:text-5xl md:text-6xl">
              Let’s build something worth remembering.
            </h2>
          </div>

          <div className="md:justify-self-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-paper"
            >
              Start a conversation
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-accent transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="AFAQ Studio — home"
              className="inline-flex items-center gap-3"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-paper/10 text-accent">
                <Spark className="h-4 w-4" />
              </span>
              <span className="flex items-baseline gap-1.5">
                <span className="text-sm font-semibold uppercase tracking-[0.18em]">
                  Afaq
                </span>
                <span className="font-serif text-xl italic text-accent">Studio</span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">
              An independent digital studio designing and building brands,
              websites and products for teams with something to say.
            </p>

            <div className="mt-8 max-w-sm">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-paper/55">
                Studio notes, once a month
              </p>
              <NewsletterForm />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-7">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-paper/55">
                Explore
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/work" className="text-paper/75 transition-colors hover:text-accent">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-paper/75 transition-colors hover:text-accent">
                    Studio
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-paper/75 transition-colors hover:text-accent">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/footer" className="text-paper/75 transition-colors hover:text-accent">
                    Sitemap
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-paper/55">
                Elsewhere
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-paper/75 transition-colors hover:text-accent"
                    >
                      {social.label} <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-paper/55">
              Get in touch
            </p>
            <ul className="mt-4 space-y-3 text-sm text-paper/65">
              <li>
                <a
                  href="mailto:hello@afaqstudio.com"
                  className="break-all transition-colors hover:text-accent"
                >
                  hello@afaqstudio.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+923001234567"
                  className="transition-colors hover:text-accent"
                >
                  +92 300 1234567
                </a>
              </li>
              <li>
                Karachi, PK
                <br />
                Working worldwide
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/10 py-6 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear initialYear={year} /> Afaq Studio. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/footer#privacy" className="transition-colors hover:text-paper">
              Privacy
            </Link>
            <Link href="/footer#terms" className="transition-colors hover:text-paper">
              Terms
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-accent"
            >
              Back to top
              <span aria-hidden="true" className="text-sm">
                ↑
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
