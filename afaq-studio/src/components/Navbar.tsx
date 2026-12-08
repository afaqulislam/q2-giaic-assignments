"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Close, Menu, Spark } from "@/components/Icons";

const navigation = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "Studio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (media.matches) {
        setOpen(false);
      }
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          aria-label="AFAQ Studio — home"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-paper transition-transform duration-300 group-hover:-rotate-12">
            <Spark className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-1.5">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-ink">
              Afaq
            </span>
            <span className="font-serif text-xl italic tracking-tight text-forest">
              Studio
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                  active
                    ? "text-forest"
                    : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-4 -bottom-px h-px origin-left bg-forest transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-ink sm:inline-flex"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink/5 md:hidden"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-ink/10 bg-paper md:hidden"
        >
          <nav aria-label="Mobile" className="mx-auto max-w-6xl px-5 py-6 sm:px-8">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const active = isActive(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-3 py-3 text-lg ${
                        active
                          ? "bg-sage/70 text-forest"
                          : "text-ink/75 hover:bg-ink/5"
                      }`}
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 opacity-50" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-ink"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-4 text-xs text-ink/60">
              <a
                href="mailto:hello@afaqstudio.com"
                className="transition-colors hover:text-forest"
              >
                hello@afaqstudio.com
              </a>
              <a
                href="https://www.linkedin.com/in/afaqulislam"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-forest"
              >
                LinkedIn ↗
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
