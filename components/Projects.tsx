"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import ProjectCard from "./ProjectCard";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const shouldReduceMotion = useReducedMotion();

  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.filterCategories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="border-b border-border bg-ivory pb-8 pt-12 text-charcoal sm:pb-10 sm:pt-16 lg:pb-12 lg:pt-20"
    >
      <Container>
        {/* Heading (scrolls normally) */}
        <div className="grid grid-cols-1 gap-4 pb-5 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-cobalt">
              03 — Selected Projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal">
              Selected work.{" "}
              <span className="font-medium text-cobalt">
                Real engineering.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
            >
              View full archive ({projects.length})
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Sticky Filter Bar Only — holds at top while scrolling through Section 03 */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="no-scrollbar sticky top-[72px] z-30 flex flex-nowrap items-center gap-x-6 overflow-x-auto border-y border-border bg-ivory/95 pt-3.5 backdrop-blur-sm sm:flex-wrap sm:gap-x-7 sm:overflow-visible"
        >
          {projectCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "relative shrink-0 whitespace-nowrap pb-3 text-[14.5px] transition-colors sm:text-[15px]",
                  active
                    ? "font-medium text-cobalt"
                    : "text-charcoal/70 hover:text-charcoal"
                )}
              >
                {category}
                {active && (
                  <motion.span
                    layoutId={
                      shouldReduceMotion ? undefined : "project-tab-underline"
                    }
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-cobalt"
                  />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.length > 0 ? (
              filtered.map((project, i) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  reverse={i % 2 === 1}
                />
              ))
            ) : (
              <div className="py-16 text-center text-base text-warm-grey">
                No projects in this category yet.
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
