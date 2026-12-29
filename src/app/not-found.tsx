import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="sky-grid flex min-h-[70svh] items-center bg-[linear-gradient(180deg,#e3f5ff,#f6fbff)] pb-16 pt-32">
      <div className="shell text-center">
        <p className="label-mono text-azure-deep">404 · Off the map</p>
        <h1 className="display-lg mt-4">This floor doesn&apos;t exist.</h1>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
          The page you were looking for isn&apos;t on KD Sure&apos;s skyline. Head back to the project
          list or open the map and pick a sector.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/projects" className="btn btn-primary">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to all homes
          </Link>
          <Link href="/explore" className="btn btn-outline">
            <Compass className="size-4 text-azure-deep" aria-hidden="true" /> Open the skyline map
          </Link>
        </div>
      </div>
    </section>
  );
}