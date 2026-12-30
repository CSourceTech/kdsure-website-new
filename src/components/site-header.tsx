"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { KdLogo } from "@/components/brand/logo";
import { whatsappHref } from "@/lib/contact";

const links = [
  { href: "/#collection", label: "Residences" },
  { href: "/explore", label: "Skyline map" },
  { href: "/find", label: "Fit Finder" },
  { href: "/roi-calculator", label: "ROI studio" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<{ open: boolean; path: string } | null>(null);
  const isHome = pathname === "/";
  const open = Boolean(menu?.open && menu.path === pathname);
  const solid = !isHome || scrolled || open;
  const toggleMenu = () => setMenu({ open: !open, path: pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // The new home, residence and About pages carry their own theme-specific headers.
  const hasOwnHeader =
    pathname === "/" || pathname === "/about" || (pathname.startsWith("/projects/") && pathname !== "/projects");
  if (hasOwnHeader) return null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "border-b border-line bg-white/82 backdrop-blur-xl supports-[backdrop-filter]:bg-white/72"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <KdLogo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[0.83rem] font-semibold transition-colors hover:text-azure-deep ${
                pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"))
                  ? "text-ink"
                  : "text-ink/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="btn btn-primary hidden !min-h-[2.6rem] !px-4 !text-[0.8rem] sm:inline-flex"
          >
            Talk to KD Sure
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref("Hi KD Sure, I'd like help choosing a home in Noida or Greater Noida West.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline hidden !min-h-[2.6rem] !px-4 !text-[0.8rem] xl:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            onClick={toggleMenu}
            className="grid size-11 place-items-center border border-line bg-white/65 text-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-line bg-white/95 backdrop-blur-xl lg:hidden">
          <nav className="shell flex flex-col py-4" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between border-b border-line py-4 font-display text-xl font-semibold text-ink"
              >
                {link.label}
                <ArrowUpRight className="size-4 text-azure-deep" aria-hidden="true" />
              </Link>
            ))}
            <Link href="/contact" className="btn btn-primary mt-5 w-full">
              Talk to KD Sure
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}