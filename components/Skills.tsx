"use client";

<<<<<<< HEAD
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
=======
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
>>>>>>> 25817bb (phone view)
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
<<<<<<< HEAD
  const shouldReduceMotion = useReducedMotion();

=======

  // Mobile interactive state
  const [mobileGroupIdx, setMobileGroupIdx] = useState(0);
  const [mobileDirection, setMobileDirection] = useState(1);
  const [mobileOpenTech, setMobileOpenTech] = useState<string>(firstItem.name);
  const tabStripRef = useRef<HTMLDivElement>(null);
  const tabBtnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeMobileGroup = capabilityGroups[mobileGroupIdx];
  const mobileProgress = ((mobileGroupIdx + 1) / capabilityGroups.length) * 100;

  const selectMobileGroup = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(capabilityGroups.length - 1, nextIdx));
    if (clamped === mobileGroupIdx) return;
    setMobileDirection(clamped > mobileGroupIdx ? 1 : -1);
    setMobileGroupIdx(clamped);
    setMobileOpenTech(capabilityGroups[clamped].items[0]?.name ?? "");

    const strip = tabStripRef.current;
    const btn = tabBtnRefs.current[clamped];
    if (strip && btn) {
      const targetLeft =
        btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  };

  const handleMobileDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      if (mobileGroupIdx < capabilityGroups.length - 1) {
        selectMobileGroup(mobileGroupIdx + 1);
      }
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      if (mobileGroupIdx > 0) {
        selectMobileGroup(mobileGroupIdx - 1);
      }
    }
  };

>>>>>>> 25817bb (phone view)
  return (
    <section
      id="capabilities"
      className="border-b border-border bg-ivory py-12 text-charcoal sm:py-16 lg:py-20"
    >
      <Container>
<<<<<<< HEAD
        <div className="grid grid-cols-1 gap-4 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
=======
        <div className="grid grid-cols-1 gap-4 border-b border-border pb-6 lg:grid-cols-12 lg:items-end lg:pb-8">
>>>>>>> 25817bb (phone view)
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-cobalt">
              05 — Technical Capabilities
            </p>
<<<<<<< HEAD
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal">
=======
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal">
>>>>>>> 25817bb (phone view)
              Tools are important.{" "}
              <span className="font-medium text-cobalt">
                What you build with them matters more.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[15px] text-charcoal/75">
<<<<<<< HEAD
              Select any technology to inspect how I apply it
=======
              <span className="lg:hidden">
                Swipe groups or tap any tool to inspect usage
              </span>
              <span className="hidden lg:inline">
                Select any technology to inspect how I apply it
              </span>
>>>>>>> 25817bb (phone view)
            </p>
          </div>
        </div>

<<<<<<< HEAD
        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Open Editorial Typographic Index — Zero Pill Badges */}
=======
        {/* Mobile / Tablet: Animated Category Switcher + Inline Expandable Tech Drawers */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 lg:hidden"
        >
          {/* Scrollable Category Tabs */}
          <div
            ref={tabStripRef}
            role="tablist"
            aria-label="Capability categories"
            className="no-scrollbar flex items-center gap-5 overflow-x-auto border-b border-border"
          >
            {capabilityGroups.map((group, idx) => {
              const isActive = idx === mobileGroupIdx;
              return (
                <button
                  key={group.title}
                  ref={(el) => {
                    tabBtnRefs.current[idx] = el;
                  }}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => selectMobileGroup(idx)}
                  className={cn(
                    "relative shrink-0 whitespace-nowrap pb-3 text-[14.5px] transition-colors",
                    isActive
                      ? "font-medium text-cobalt"
                      : "text-charcoal/70 hover:text-charcoal"
                  )}
                >
                  <span className="mr-1.5 font-mono text-xs opacity-75">
                    {group.number}
                  </span>
                  {group.title}
                  {isActive && (
                    <motion.span
                      layoutId={
                        shouldReduceMotion ? undefined : "mobile-cap-tab-underline"
                      }
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-cobalt"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Swipeable Group Card with Staggered Tools + Inline Accordion */}
          <div className="mt-5 overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={mobileDirection}>
              <motion.div
                key={activeMobileGroup.title}
                custom={mobileDirection}
                variants={
                  shouldReduceMotion
                    ? undefined
                    : {
                        enter: (dir: number) => ({
                          x: dir >= 0 ? 40 : -40,
                          opacity: 0,
                        }),
                        center: { x: 0, opacity: 1 },
                        exit: (dir: number) => ({
                          x: dir >= 0 ? -40 : 40,
                          opacity: 0,
                        }),
                      }
                }
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.16}
                onDragEnd={handleMobileDragEnd}
                className="touch-pan-y"
              >
                <div className="border-b border-border pb-4">
                  <span className="font-mono text-xs font-medium text-cobalt">
                    {activeMobileGroup.number} / {String(capabilityGroups.length).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-medium tracking-tight text-charcoal">
                    {activeMobileGroup.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.55] text-charcoal/75">
                    {activeMobileGroup.summary}
                  </p>
                </div>

                <div className="divide-y divide-border border-b border-border">
                  {activeMobileGroup.items.map((item, itemIdx) => {
                    const isOpen = mobileOpenTech === item.name;
                    return (
                      <motion.div
                        key={item.name}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: shouldReduceMotion ? 0 : itemIdx * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() =>
                            setMobileOpenTech(isOpen ? "" : item.name)
                          }
                          className="flex w-full items-center justify-between gap-3 py-3.5 text-left"
                        >
                          <span
                            className={cn(
                              "text-[15.5px] transition-colors",
                              isOpen
                                ? "font-medium text-cobalt"
                                : "text-charcoal"
                            )}
                          >
                            {item.name}
                          </span>
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "text-xs transition-colors",
                                isOpen ? "text-cobalt" : "text-warm-grey"
                              )}
                            >
                              {item.project}
                            </span>
                            <ChevronDown
                              size={15}
                              className={cn(
                                "shrink-0 text-warm-grey transition-transform duration-200",
                                isOpen && "rotate-180 text-cobalt"
                              )}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={
                                shouldReduceMotion
                                  ? false
                                  : { opacity: 0, height: 0 }
                              }
                              animate={{ opacity: 1, height: "auto" }}
                              exit={
                                shouldReduceMotion
                                  ? undefined
                                  : { opacity: 0, height: 0 }
                              }
                              transition={{
                                duration: 0.26,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="overflow-hidden"
                            >
                              <div className="mb-3.5 border-l-2 border-cobalt bg-beige/65 p-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-warm-grey">
                                  How I use it
                                </p>
                                <p className="mt-1 text-[14.5px] leading-[1.55] text-charcoal">
                                  {item.usage}
                                </p>
                                {item.projectSlug && (
                                  <Link
                                    href={`/work/${item.projectSlug}`}
                                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-cobalt underline decoration-cobalt/40 underline-offset-4"
                                  >
                                    Read case study
                                    <ArrowUpRight size={14} />
                                  </Link>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Cobalt Blue Progress Bar + Prev/Next Controls */}
          <div className="mt-5">
            <div className="relative h-[2px] w-full bg-border">
              <motion.div
                className="absolute inset-y-0 left-0 bg-cobalt"
                initial={false}
                animate={{ width: `${mobileProgress}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-xs text-warm-grey">
                {activeMobileGroup.number} — {activeMobileGroup.title}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectMobileGroup(mobileGroupIdx - 1)}
                  disabled={mobileGroupIdx === 0}
                  aria-label="Previous capability group"
                  className="flex h-9 w-9 items-center justify-center border border-border bg-ivory text-charcoal transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-35 disabled:hover:border-border disabled:hover:text-charcoal"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => selectMobileGroup(mobileGroupIdx + 1)}
                  disabled={mobileGroupIdx === capabilityGroups.length - 1}
                  aria-label="Next capability group"
                  className="flex h-9 w-9 items-center justify-center border border-border bg-ivory text-charcoal transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-35 disabled:hover:border-border disabled:hover:text-charcoal"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Desktop: Open Editorial Typographic Index + Sticky Detail Column */}
        <div className="mt-10 hidden grid-cols-1 gap-12 lg:grid lg:grid-cols-12 lg:gap-14">
>>>>>>> 25817bb (phone view)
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

<<<<<<< HEAD
          {/* Open Editorial Detail Column */}
=======
>>>>>>> 25817bb (phone view)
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
