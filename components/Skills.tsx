"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import { capabilityGroups, type CapabilityItem } from "@/data/toolkit";
import { cn } from "@/lib/utils";

export default function Skills() {
  const firstItem = capabilityGroups[0].items[0];
  const [activeTech, setActiveTech] = useState<{
    groupTitle: string;
    item: CapabilityItem;
  }>({
    groupTitle: capabilityGroups[0].title,
    item: firstItem,
  });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="capabilities"
      className="border-b border-border bg-ivory py-12 text-charcoal sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-cobalt">
              05 — Technical Capabilities
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal">
              Tools are important.{" "}
              <span className="font-medium text-cobalt">
                What you build with them matters more.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[15px] text-charcoal/75">
              Select any technology to inspect how I apply it
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Open Editorial Typographic Index — Zero Pill Badges */}
          <div className="divide-y divide-border lg:col-span-8">
            {capabilityGroups.map((group) => (
              <div
                key={group.title}
                className="grid grid-cols-1 gap-5 py-7 first:pt-0 sm:grid-cols-12 sm:gap-8"
              >
                <div className="sm:col-span-5">
                  <span className="text-sm font-medium text-cobalt">
                    {group.number}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-medium tracking-tight text-charcoal">
                    {group.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.6] text-charcoal/75">
                    {group.summary}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-2 sm:col-span-7">
                  {group.items.map((item) => {
                    const isSelected = activeTech.item.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onMouseEnter={() =>
                          setActiveTech({ groupTitle: group.title, item })
                        }
                        onFocus={() =>
                          setActiveTech({ groupTitle: group.title, item })
                        }
                        onClick={() =>
                          setActiveTech({ groupTitle: group.title, item })
                        }
                        className={cn(
                          "group flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-transparent py-1 text-left text-[15.5px] transition-colors sm:text-[16px]",
                          isSelected
                            ? "border-cobalt font-medium text-cobalt"
                            : "text-charcoal hover:text-cobalt"
                        )}
                      >
                        <span>{item.name}</span>
                        <span
                          className={cn(
                            "text-sm transition-opacity",
                            isSelected
                              ? "text-cobalt opacity-100"
                              : "text-warm-grey opacity-0 group-hover:opacity-100"
                          )}
                        >
                          {item.project}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Open Editorial Detail Column */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 border-t-2 border-cobalt bg-beige p-6 sm:p-8">
              <p className="text-sm font-medium text-warm-grey">
                {activeTech.groupTitle}
              </p>

              <motion.div
                key={activeTech.item.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-3"
              >
                <h3 className="font-display text-2xl font-medium tracking-tight text-charcoal sm:text-3xl">
                  {activeTech.item.name}
                </h3>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-medium text-warm-grey">
                    How I use it
                  </p>
                  <p className="mt-1.5 text-[16px] leading-[1.65] text-charcoal">
                    {activeTech.item.usage}
                  </p>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-medium text-warm-grey">
                    Related Project
                  </p>
                  <p className="mt-1 font-display text-lg font-medium text-cobalt">
                    {activeTech.item.project}
                  </p>

                  {activeTech.item.projectSlug && (
                    <Link
                      href={`/work/${activeTech.item.projectSlug}`}
                      className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
                    >
                      Read case study
                      <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>
              </motion.div>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
