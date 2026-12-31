import Link from "next/link";
import { MessageSquare, Phone } from "lucide-react";

/**
 * Persistent contact shortcuts: property advisor bottom-left, WhatsApp bottom-right.
 * Fixed, explicitly sized and GPU-friendly so scrolling stays smooth.
 */
export function FloatingContact() {
  return (
    <>
      <Link
        href="/contact"
        className="group fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/90 p-3 text-ink shadow-[0_10px_30px_-12px_rgba(13,13,12,0.45)] backdrop-blur transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(13,13,12,0.55)] active:scale-95 md:bottom-6 md:left-6 md:h-14 md:w-14"
        aria-label="Property advisor — talk to KD Sure"
      >
        <MessageSquare className="size-5 transition-colors group-hover:text-stone" aria-hidden="true" />
      </Link>
      <a
        href="https://wa.me/919540066755?text=Hi%20KD%20Sure%2C%20I'd%20like%20to%20explore%20residences."
        target="_blank"
        rel="noreferrer"
        className="group fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#25D366] p-3 text-white shadow-[0_10px_30px_-12px_rgba(13,13,12,0.45)] backdrop-blur transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-12px_rgba(13,13,12,0.55)] active:scale-95 md:bottom-6 md:right-6 md:h-14 md:w-14"
        aria-label="WhatsApp KD Sure"
      >
        <Phone className="size-5" aria-hidden="true" />
      </a>
    </>
  );
}
