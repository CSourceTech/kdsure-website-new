"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "approach", label: "Approach" },
  { id: "limits", label: "Limits" },
  { id: "contact", label: "Contact" },
];

export function DotNav() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px" },
    );
    for (const section of sections) {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex"
      aria-label="Page sections"
    >
      {sections.map((section) => {
        const current = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={section.label}
            aria-current={current ? "true" : undefined}
            className="group relative flex size-5 items-center justify-center"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                current
                  ? "size-3 bg-ink"
                  : "size-2 bg-ink/25 group-hover:scale-125 group-hover:bg-ink/60"
              }`}
            />
            <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white opacity-0 transition-opacity group-hover:opacity-100">
              {section.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
