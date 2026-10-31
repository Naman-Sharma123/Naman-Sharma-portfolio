"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Section = { id: string; label: string };

function useActiveSection(sections: readonly Section[]) {
  const [active, setActive] = useState(sections[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sections]);

  return active;
}

function NavLink({
  id,
  label,
  active,
  variant,
}: {
  id: string;
  label: string;
  active: boolean;
  variant: "mobile" | "desktop";
}) {
  return (
    <a
      href={`#${id}`}
      className={cn(
        "transition-colors duration-300 whitespace-nowrap",
        variant === "mobile"
          ? cn(
              "text-[13px] px-3.5 py-1.5 rounded-full border",
              active
                ? "text-paper border-line-strong bg-ink-soft"
                : "text-paper/50 border-line hover:text-paper/75"
            )
          : cn(
              "text-[14px] block",
              active ? "text-paper" : "text-paper/45 hover:text-paper/75"
            )
      )}
    >
      {label}
    </a>
  );
}

export function AboutMobileNav({ sections }: { sections: readonly Section[] }) {
  const active = useActiveSection(sections);

  return (
    <nav
      aria-label="About page sections"
      className="lg:hidden sticky top-[76px] z-40 -mx-5 sm:-mx-6 md:-mx-10 px-5 sm:px-6 md:px-10 py-3.5 bg-ink/90 backdrop-blur-md border-b border-line"
    >
      <ul className="flex gap-2.5 overflow-x-auto no-scrollbar pb-0.5">
        {sections.map(({ id, label }) => (
          <li key={id} className="shrink-0">
            <NavLink id={id} label={label} active={active === id} variant="mobile" />
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function AboutSectionNav({ sections }: { sections: readonly Section[] }) {
  const active = useActiveSection(sections);

  return (
    <nav
      aria-label="About page sections"
      className="hidden lg:block sticky top-[120px] self-start"
    >
      <p className="text-[12px] uppercase tracking-[0.14em] text-muted mb-5">On this page</p>
      <ul className="space-y-3">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <NavLink id={id} label={label} active={active === id} variant="desktop" />
          </li>
        ))}
      </ul>
    </nav>
  );
}

