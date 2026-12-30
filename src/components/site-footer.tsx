import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { KdLogo } from "@/components/brand/logo";
import { contact, mailHref, telHref } from "@/lib/contact";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/projects", label: "All homes" },
      { href: "/explore", label: "Skyline map" },
      { href: "/find", label: "Fit Finder" },
      { href: "/roi-calculator", label: "ROI studio" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-obsidian text-white">
      <div className="pointer-events-none absolute -right-20 -top-32 size-[30rem] rounded-full bg-white/5 blur-3xl" />
      <div className="shell relative grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <div className="[&_span]:!text-white [&_.text-azure-deep]:!text-[#c8a66a]">
            <KdLogo />
          </div>
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            A clearer way to choose a home in Noida and Greater Noida West. Explore the skyline,
            compare what fits, and talk to a person before you visit.
          </p>
          <p className="label-mono mt-8 text-white/40">Skyline advisory · Noida</p>
        </div>

        <div className="md:col-span-2">
          <p className="label-mono text-[#c8a66a]">Explore</p>
          <ul className="mt-5 space-y-3">
            {columns[0].links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/70 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <p className="label-mono text-[#c8a66a]">More</p>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                About KD Sure
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <a href={contact.facebook} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                Facebook
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <p className="label-mono text-[#c8a66a]">Talk to us</p>
          <ul className="mt-5 space-y-4 text-sm text-white/75">
            <li>
              <a href={telHref()} className="flex items-start gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-[#c8a66a]" aria-hidden="true" />
                {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={mailHref()} className="flex items-start gap-3 break-all transition-colors hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#c8a66a]" aria-hidden="true" />
                {contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#c8a66a]" aria-hidden="true" />
              {contact.location}
            </li>
          </ul>
          <Link href="/contact" className="link-underline mt-6 !text-white !decoration-white/35">
            Send an enquiry <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="shell relative border-t border-white/12 py-7 text-xs leading-relaxed text-white/45">
        <p className="max-w-4xl">
          Project names, images, plans, amenities, prices and possession dates are published by the
          respective developers and shared for information. They are indicative, may change, and do
          not constitute an offer or legal advice. Verify RERA registration, sanctioned plans and
          availability with KD Sure before paying any amount. The 3D tower and apartment interior on
          this site are representative concept demos, not any project&apos;s sanctioned plan.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="label-mono text-white/35">© 2026 KD Sure</span>
          <span className="label-mono text-white/35">Project snapshot · 29 Dec 2026</span>
        </div>
      </div>
    </footer>
  );
}