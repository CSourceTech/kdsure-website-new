"use client";

import { useState } from "react";
import { Check, Mail, MessageCircle, Send } from "lucide-react";
import { contact, whatsappHref } from "@/lib/contact";

const interests = [
  "A home to live in",
  "A home as an investment",
  "A plot or land parcel",
  "Something else",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(interests[0]);
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [opened, setOpened] = useState(false);
  const [error, setError] = useState("");

  function buildText() {
    return [
      "Hi KD Sure,",
      "",
      `My name is ${name.trim()}.`,
      `I'm interested in: ${interest}.`,
      budget.trim() ? `Comfortable budget: ${budget.trim()}.` : "",
      message.trim() ? `Details: ${message.trim()}.` : "",
      phone.trim() ? `You can reach me on ${phone.trim()}.` : "",
      "",
      "Please get in touch.",
    ]
      .filter((line) => line !== "")
      .join("\n");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please tell us your name.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Please enter a 10-digit phone number.");
      return;
    }
    if (!consent) {
      setError("Please tick the consent box so we can contact you.");
      return;
    }
    window.open(whatsappHref(buildText()), "_blank", "noopener,noreferrer");
    setOpened(true);
  }

  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent("Enquiry from kdsure.com")}&body=${encodeURIComponent(buildText())}`;

  return (
    <form onSubmit={handleSubmit} className="border border-line bg-white p-5 md:p-7" noValidate>
      <p className="label-mono text-azure-deep">Send an enquiry</p>
      <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.035em] text-ink md:text-3xl">
        Tell us what you&apos;re looking for.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        This form prepares a WhatsApp message to KD Sure. Nothing is stored on this site yet.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="label-mono text-[0.6rem] text-muted">Your name *</span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoComplete="name"
            placeholder="Full name"
            className="mt-2 h-11 w-full border border-line bg-mist/35 px-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-azure focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="label-mono text-[0.6rem] text-muted">Phone / WhatsApp *</span>
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
            autoComplete="tel"
            placeholder="+91"
            className="mt-2 h-11 w-full border border-line bg-mist/35 px-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-azure focus:bg-white"
          />
        </label>
        <label className="block">
          <span className="label-mono text-[0.6rem] text-muted">I&apos;m looking for</span>
          <select
            value={interest}
            onChange={(event) => setInterest(event.target.value)}
            className="mt-2 h-11 w-full border border-line bg-mist/35 px-3 text-sm text-ink outline-none transition-colors focus:border-azure focus:bg-white"
          >
            {interests.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="label-mono text-[0.6rem] text-muted">Comfortable budget (optional)</span>
          <input
            type="text"
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
            placeholder="e.g. ₹1.5–2 Cr"
            className="mt-2 h-11 w-full border border-line bg-mist/35 px-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-azure focus:bg-white"
          />
        </label>
      </div>

      <label className="mt-4 block">
        <span className="label-mono text-[0.6rem] text-muted">Anything specific? (optional)</span>
        <textarea
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Preferred sector, BHK, possession window, projects you've shortlisted…"
          className="mt-2 w-full resize-y border border-line bg-mist/35 px-3 py-2.5 text-sm leading-relaxed text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-azure focus:bg-white"
        />
      </label>

      <label className="mt-5 flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-0.5 size-4 shrink-0 accent-[var(--azure)]"
        />
        <span>
          I agree to be contacted by KD Sure on WhatsApp, phone or email about my enquiry. I understand
          project prices and availability must be confirmed and are not an offer.
        </span>
      </label>

      {error ? (
        <p className="mt-4 border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      {opened ? (
        <p className="mt-4 flex items-start gap-2 border border-skysoft bg-skysoft/50 px-3 py-2.5 text-xs leading-relaxed text-ink" role="status">
          <Check className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
          WhatsApp should now open in a new tab with your message ready to send. If it didn&apos;t,
          use the email option below or call {contact.phoneDisplay}.
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn btn-primary flex-1">
          <MessageCircle className="size-4" aria-hidden="true" />
          Continue on WhatsApp
          <Send className="size-3.5" aria-hidden="true" />
        </button>
        <a href={mailto} className="btn btn-outline flex-1">
          <Mail className="size-4" aria-hidden="true" />
          Send by email instead
        </a>
      </div>
    </form>
  );
}