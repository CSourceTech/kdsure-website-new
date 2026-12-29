import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { PageIntro } from "@/components/page-intro";
import { contact, mailHref, telHref, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact KD Sure",
  description:
    "Talk to KD Sure about homes in Noida and Greater Noida West, a plot requirement or a shortlist from the Fit Finder. Call, WhatsApp or email.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="A person, not a portal."
        lead="Share the brief from the Fit Finder, ask about a specific project, or tell us what you're trying to solve. We'll respond on WhatsApp, phone or email."
      />
      <section className="shell grid gap-8 py-12 md:py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <div className="space-y-4 lg:col-span-5">
          <div className="border border-line bg-white p-5 md:p-6">
            <p className="label-mono text-azure-deep">Direct lines</p>
            <ul className="mt-5 space-y-4">
              <li>
                <a href={telHref()} className="group flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center bg-skysoft text-azure-deep">
                    <Phone className="size-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="label-mono block text-[0.56rem] text-muted">Call</span>
                    <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-azure-deep">
                      {contact.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref("Hi KD Sure, I'd like help choosing a home in Noida or Greater Noida West.")}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="grid size-11 shrink-0 place-items-center bg-skysoft text-azure-deep">
                    <MessageCircle className="size-4.5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="label-mono block text-[0.56rem] text-muted">WhatsApp</span>
                    <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-azure-deep">
                      Start a chat
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a href={mailHref()} className="group flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center bg-skysoft text-azure-deep">
                    <Mail className="size-4.5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="label-mono block text-[0.56rem] text-muted">Email</span>
                    <span className="mt-1 block break-all font-display text-base font-bold text-ink group-hover:text-azure-deep">
                      {contact.email}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          <div className="border border-line bg-mist/65 p-5 md:p-6">
            <p className="label-mono text-azure-deep">Service area</p>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
              <MapPin className="mt-0.5 size-4 shrink-0 text-azure-deep" aria-hidden="true" />
              {contact.location}
            </p>
            <p className="mt-3 flex items-start gap-2.5 text-sm leading-relaxed text-ink/80">
              <Clock className="mt-0.5 size-4 shrink-0 text-azure-deep" aria-hidden="true" />
              Website requests are prepared for WhatsApp or email. Response times depend on the team&apos;s
              availability; no response-time promise is made here.
            </p>
          </div>

          <div className="border border-line bg-ink p-5 text-white md:p-6">
            <p className="label-mono text-sky-300">Before you send</p>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Please don&apos;t share ID documents, payment details or financial credentials over
              WhatsApp or email. KD Sure only needs your contact details and requirement to start a
              conversation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}