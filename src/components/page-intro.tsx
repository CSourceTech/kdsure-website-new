import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section className="sky-grid relative overflow-hidden border-b border-line bg-[linear-gradient(180deg,#e3f5ff_0%,#f6fbff_100%)] pb-12 pt-10 md:pb-20 md:pt-16">
      <div className="pointer-events-none absolute -right-24 top-16 size-[26rem] rounded-full bg-sky-200/55 blur-3xl" />
      <div className="shell relative">
        <p className="label-mono flex items-center gap-3 text-azure-deep">
          <span className="h-px w-8 bg-azure" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="display-lg mt-5 max-w-4xl">{title}</h1>
        {lead ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:mt-6 md:text-lg">{lead}</p> : null}
        {children ? <div className="mt-7 md:mt-8">{children}</div> : null}
      </div>
    </section>
  );
}

export function SectionHead({
  no,
  eyebrow,
  title,
  lead,
  light = false,
}: {
  no?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <p
        className={`label-mono flex items-center gap-3 ${light ? "text-sky-300" : "text-azure-deep"}`}
      >
        {no ? (
          <>
            <span>{no}</span>
            <span className={`h-px w-7 ${light ? "bg-sky-300/50" : "bg-azure/50"}`} aria-hidden="true" />
          </>
        ) : null}
        {eyebrow}
      </p>
      <h2 className={`display-md mt-4 ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {lead ? (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${light ? "text-white/65" : "text-muted"}`}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}