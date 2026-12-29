import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import type { KdProject } from "@/data/projects";

export function ProjectCard({ project, priority = false }: { project: KdProject; priority?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-azure/40 hover:shadow-[0_28px_70px_-38px_rgba(8,85,135,0.45)]">
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-skysoft">
        <Image
          src={project.images[0]}
          alt={`${project.name} project visual`}
          fill
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/75 to-transparent" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 bg-white/90 px-2.5 py-1.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.12em] text-ink backdrop-blur">
          <MapPin className="size-3 text-azure-deep" aria-hidden="true" />
          {project.sector}
        </span>
        {project.featuredOrder < 99 ? (
          <span className="absolute right-4 top-4 bg-ink px-2.5 py-1.5 font-mono text-[0.62rem] font-medium uppercase tracking-[0.12em] text-white">
            KD Sure spotlight
          </span>
        ) : null}
        <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-3 text-white">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.13em] text-white/80">
            {project.publishedPossession}
          </span>
          <span className="grid size-9 place-items-center bg-white text-ink transition-colors group-hover:bg-azure group-hover:text-white">
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-5 md:px-6 md:pb-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.03em] text-ink">
            <Link href={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>
        </div>
        <p className="mt-2 text-sm text-muted">{project.publishedConfig}</p>
        <div className="mt-auto grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
          <div>
            <p className="label-mono text-[0.58rem] text-muted">Published rate</p>
            <p className="mt-1 font-semibold text-ink">{project.publishedPrice}</p>
          </div>
          <div>
            <p className="label-mono text-[0.58rem] text-muted">Sizes</p>
            <p className="mt-1 font-semibold text-ink">{project.publishedArea}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectCardMini({ project }: { project: KdProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex items-center gap-3 border-b border-line py-3 transition-colors hover:bg-white/60"
    >
      <div className="relative h-14 w-16 shrink-0 overflow-hidden bg-skysoft">
        <Image src={project.images[0]} alt="" fill sizes="64px" className="object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-sm font-bold text-ink">{project.name}</p>
        <p className="mt-0.5 truncate text-xs text-muted">
          {project.publishedConfig} · {project.publishedPrice}
        </p>
      </div>
      <ArrowUpRight className="size-4 shrink-0 text-azure-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}