"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { href: "/#collection", label: "Residences" },
  { href: "/#collection", label: "Availability" },
  { href: "/explore", label: "Skyline map" },
  { href: "/find", label: "Fit Finder" },
  { href: "/roi-calculator", label: "ROI studio" },
  { href: "/about", label: "About" },
];

export function ThemeHeader({
  tone = "light",
  overlay = false,
  ctaLabel = "Book a viewing",
  ctaHref = "/contact",
}: {
  tone?: "light" | "dark";
  overlay?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dark = tone === "dark";
  const solid = !overlay || scrolled;

  return (
    <header
      className={`${overlay ? "fixed" : "sticky"} inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? dark
            ? "border-b border-white/10 bg-[#0d0d0c]/82 text-white backdrop-blur-xl"
            : "border-b border-black/8 bg-white/92 text-ink backdrop-blur-xl"
          : "border-b border-transparent bg-transparent text-white"
      }`}
    >
      <div className="shell flex h-[4.75rem] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5" aria-label="KD Sure home">
          <span
            className={`grid size-9 place-items-center rounded-full ${
              dark ? "bg-white text-ink" : "bg-ink text-white"
            }`}
          >
            <svg viewBox="0 0 36 36" className="size-5" aria-hidden="true">
              <rect x="7" y="20" width="4.5" height="10" fill="currentColor" />
              <rect x="14" y="14" width="4.5" height="16" fill="currentColor" />
              <rect x="21" y="7" width="4.5" height="23" fill="currentColor" />
              <circle cx="28.5" cy="8.5" r="1.6" fill="currentColor" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-jost text-[1.15rem] font-medium tracking-[0.22em]">KD SURE</span>
            <span
              className={`mt-1 font-jost text-[0.55rem] uppercase tracking-[0.26em] ${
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
              key={link.label}
              href={link.href}
              className={`font-jost text-[0.92rem] font-normal transition-colors ${
                dark ? "text-white/70 hover:text-white" : "text-ink/70 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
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
            className={`grid size-11 place-items-center rounded-full transition-transform hover:scale-[1.04] ${
              dark ? "bg-white text-ink" : "bg-ink text-white"
            }`}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="absolute inset-x-0 top-full border-b border-black/10 bg-white text-ink shadow-[0_30px_80px_-40px_rgba(13,13,12,0.45)]">
          <nav className="shell grid gap-8 py-8 md:grid-cols-12" aria-label="Menu">
            <div className="md:col-span-5">
              <p className="theme-kicker text-stone">KD Sure · Noida &amp; Greater Noida West</p>
              <p className="mt-4 max-w-sm font-jost text-2xl font-light leading-snug">
                A considered collection of high-rise residences, with a person to help you choose.
              </p>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-5 py-3 font-jost text-sm font-medium text-white"
              >
                Talk to KD Sure <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="grid gap-1 md:col-span-4 md:col-start-7">
              {[...navLinks.filter((l, i, a) => a.findIndex((x) => x.label === l.label) === i), { href: "/contact", label: "Contact" }].map(
                (link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-black/8 py-3 font-jost text-xl font-light transition-colors hover:text-stone"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4" />
                  </Link>
                ),
              )}
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
