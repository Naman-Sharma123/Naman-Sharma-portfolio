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
        "whitespace-nowrap transition-colors duration-200",
        variant === "mobile"
          ? cn(
              "rounded-sm border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider",
              active
                ? "border-cobalt bg-cobalt text-white"
                : "border-border bg-ivory text-warm-grey hover:text-charcoal"
            )
          : cn(
              "block border-l-2 pl-3 text-sm",
              active
                ? "border-cobalt font-medium text-charcoal"
                : "border-border text-warm-grey hover:text-charcoal"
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
      className="-mx-5 sticky top-[72px] z-40 border-b border-border bg-ivory/92 px-5 py-3 backdrop-blur-md sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:hidden"
    >
      <ul className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5">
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
      className="sticky top-[110px] hidden self-start lg:block"
    >
      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-warm-grey">
        On this page
      </p>
      <ul className="space-y-2.5">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <NavLink id={id} label={label} active={active === id} variant="desktop" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
