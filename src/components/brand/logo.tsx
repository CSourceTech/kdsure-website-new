import Link from "next/link";

export function KdLogo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="KD Sure home">
      <span className="relative block h-9 w-9 overflow-hidden bg-ink transition-transform duration-300 group-hover:-translate-y-0.5">
        <svg viewBox="0 0 36 36" className="h-full w-full" aria-hidden="true">
          <rect x="5" y="18" width="5" height="12" fill="#6ec9f5" />
          <rect x="12.5" y="12" width="5" height="18" fill="#dff4ff" />
          <rect x="20" y="7" width="5" height="23" fill="#ffffff" />
          <rect x="27.5" y="3" width="3.5" height="27" fill="#0a9bea" />
          <circle cx="29.2" cy="8" r="1.6" fill="#ffc56b" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-bold tracking-[-0.04em] text-ink">
            KD <span className="text-azure-deep">SURE</span>
          </span>
          <span className="label-mono mt-1 text-[0.55rem] text-muted">Skyline advisory</span>
        </span>
      )}
    </Link>
  );
}