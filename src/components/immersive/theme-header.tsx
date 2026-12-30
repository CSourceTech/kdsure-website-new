"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/projects", label: "Residences" },
  { href: "/explore", label: "Skyline map" },
  { href: "/find", label: "Fit Finder" },
  { href: "/roi-calculator", label: "ROI studio" },
  { href: "/about", label: "About" },
];

export function ThemeHeader({
  tone = "light",
  ctaLabel = "Talk to KD Sure",
  ctaHref = "/contact",
}: {
  tone?: "light" | "dark";
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const dark = tone === "dark";

  return (
    <header
      className={`sticky top-0 z-50 border-b backdrop-blur-xl ${
        dark
          ? "border-white/10 bg-[#0d0d0c]/95 text-white"
          : "border-black/8 bg-white/92 text-ink"
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-3 md:h-[4.75rem] md:gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="KD Sure home">
          <span
            className={`grid size-8 place-items-center rounded-full md:size-9 ${
              dark ? "bg-white text-ink" : "bg-ink text-white"
            }`}
          >
            <svg viewBox="0 0 36 36" className="size-[1.1rem] md:size-5" aria-hidden="true">
              <rect x="7" y="20" width="4.5" height="10" fill="currentColor" />
              <rect x="14" y="14" width="4.5" height="16" fill="currentColor" />
              <rect x="21" y="7" width="4.5" height="23" fill="currentColor" />
              <circle cx="28.5" cy="8.5" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-jost text-[1rem] font-medium tracking-[0.2em] md:text-[1.15rem] md:tracking-[0.22em]">
              KD SURE
            </span>
            <span
              className={`mt-1 font-jost text-[0.5rem] uppercase tracking-[0.22em] md:text-[0.55rem] md:tracking-[0.26em] ${
                dark ? "text-white/55" : "text-stone"
              }`}
            >
              Residences &amp; advisory
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-jost text-[0.92rem] font-normal transition-colors ${
                dark ? "text-white/70 hover:text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={ctaHref}
            className={`hidden items-center rounded-full px-5 py-2.5 font-jost text-sm font-medium transition-colors sm:inline-flex ${
              dark
                ? "border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-ink"
                : "border border-ink/15 bg-white text-ink hover:border-ink"
            }`}
          >
            {ctaLabel}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`grid size-10 place-items-center rounded-full transition-transform active:scale-95 md:size-11 ${
              dark ? "bg-white text-ink" : "bg-ink text-white"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="theme-mobile-menu"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="theme-mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-black/10 bg-white text-ink shadow-[0_30px_80px_-40px_rgba(13,13,12,0.45)] md:max-h-[calc(100dvh-4.75rem)]"
        >
          <nav className="shell grid gap-6 py-6 md:grid-cols-12 md:gap-8 md:py-8" aria-label="Menu">
            <div className="hidden md:col-span-5 md:block">
              <p className="theme-kicker text-stone">KD Sure · Noida &amp; Greater Noida West</p>
              <p className="mt-4 max-w-sm font-jost text-2xl font-light leading-snug">
                A considered collection of high-rise residences, with a person to help you choose.
              </p>
              <Link
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 font-jost text-sm font-medium text-white"
              >
                {ctaLabel} <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="md:col-span-4 md:col-start-7">
              {[...navLinks, { href: "/contact", label: "Contact" }].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-black/8 py-3.5 font-jost text-lg font-light transition-colors hover:text-stone md:py-3 md:text-xl"
                >
                  {link.label}
                  <ArrowUpRight className="size-4" />
                </Link>
              ))}
              <Link
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 font-jost text-sm font-medium text-white md:hidden"
              >
                {ctaLabel} <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
