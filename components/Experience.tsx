"use client";

<<<<<<< HEAD
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
=======
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
>>>>>>> 25817bb (phone view)
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import EmphasizeMetrics from "./EmphasizeMetrics";
import { experience } from "@/data/experience";
<<<<<<< HEAD
=======
import { cn } from "@/lib/utils";
>>>>>>> 25817bb (phone view)

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

<<<<<<< HEAD
  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
=======
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(experience.length - 1, nextIndex));
    if (clamped === activeIndex) return;
    setDirection(clamped > activeIndex ? 1 : -1);
    setActiveIndex(clamped);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      if (activeIndex < experience.length - 1) {
        goTo(activeIndex + 1);
      }
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      if (activeIndex > 0) {
        goTo(activeIndex - 1);
      }
    }
  };

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
>>>>>>> 25817bb (phone view)
      if (progressLineRef.current && timelineWrapRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0, transformOrigin: "top center" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineWrapRef.current,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 0.4,
            },
          }
        );
      }

      const items = itemRefs.current.filter(Boolean);
      items.forEach((item) => {
        if (!item) return;
        gsap.fromTo(
          item,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
<<<<<<< HEAD
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

=======
    });

    return () => mm.revert();
  }, [shouldReduceMotion]);

  const activeJob = experience[activeIndex];
  const progressPercent = ((activeIndex + 1) / experience.length) * 100;

>>>>>>> 25817bb (phone view)
  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-border bg-ivory py-12 text-charcoal sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 border-b border-border pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-sm font-medium text-cobalt">04 — Experience</p>
            <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal">
              Where I&apos;ve built and{" "}
              <span className="font-medium text-cobalt">
                what I&apos;ve learned.
              </span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-[15px] text-charcoal/75">
              2025 — Present · Industry Timeline
            </p>
          </div>
        </div>

<<<<<<< HEAD
        <div ref={timelineWrapRef} className="relative mt-8 pl-6 sm:pl-10">
=======
        {/* Mobile / Tablet: Swipeable Experience Card + Cobalt Progress Follower */}
        <div className="mt-7 lg:hidden">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                key={`${activeJob.company}-${activeJob.role}`}
                custom={direction}
                variants={
                  shouldReduceMotion
                    ? undefined
                    : {
                        enter: (dir: number) => ({
                          x: dir >= 0 ? 48 : -48,
                          opacity: 0,
                        }),
                        center: { x: 0, opacity: 1 },
                        exit: (dir: number) => ({
                          x: dir >= 0 ? -48 : 48,
                          opacity: 0,
                        }),
                      }
                }
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                className="touch-pan-y cursor-grab border border-border border-t-2 border-t-cobalt bg-beige/45 p-5 active:cursor-grabbing sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-cobalt">
                    {activeJob.period} · {activeJob.type}
                  </p>
                  <span className="font-mono text-xs text-warm-grey">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(experience.length).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-charcoal">
                  {activeJob.company}
                </h3>
                <p className="mt-0.5 text-base font-medium text-charcoal/80">
                  {activeJob.role}
                </p>

                <p className="mt-4 text-[15px] leading-[1.6] text-charcoal">
                  {activeJob.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-charcoal/85">
                  {activeJob.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt" />
                      <span>
                        <EmphasizeMetrics text={bullet} />
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 border-t border-border pt-3.5 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
                  <span className="font-medium text-charcoal">
                    Technologies:{" "}
                  </span>
                  {activeJob.technologies.join(" · ")}
                </p>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Cobalt Blue Timeline Progress Follower */}
          <div className="mt-5">
            <div className="relative h-[2px] w-full bg-border">
              <motion.div
                className="absolute inset-y-0 left-0 bg-cobalt"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {experience.map((job, idx) => {
                  const isActive = idx === activeIndex;
                  const isPassed = idx <= activeIndex;
                  return (
                    <button
                      key={`${job.company}-${job.role}-dot`}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`View ${job.role} at ${job.company}`}
                      aria-current={isActive ? "step" : undefined}
                      className="group flex items-center gap-1.5 py-1"
                    >
                      <span
                        className={cn(
                          "h-2.5 w-2.5 rounded-full transition-all",
                          isActive
                            ? "scale-110 bg-cobalt ring-4 ring-cobalt/15"
                            : isPassed
                              ? "bg-cobalt"
                              : "bg-border group-hover:bg-cobalt/50"
                        )}
                      />
                      <span
                        className={cn(
                          "font-mono text-xs transition-colors",
                          isActive
                            ? "font-medium text-cobalt"
                            : "text-warm-grey group-hover:text-charcoal"
                        )}
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <span className="mr-1 text-xs text-warm-grey">Swipe</span>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous experience"
                  className="flex h-9 w-9 items-center justify-center border border-border bg-ivory text-charcoal transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-35 disabled:hover:border-border disabled:hover:text-charcoal"
                >
                  <ArrowLeft size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  disabled={activeIndex === experience.length - 1}
                  aria-label="Next experience"
                  className="flex h-9 w-9 items-center justify-center border border-border bg-ivory text-charcoal transition-colors hover:border-cobalt hover:text-cobalt disabled:opacity-35 disabled:hover:border-border disabled:hover:text-charcoal"
                >
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop: Vertical Timeline */}
        <div
          ref={timelineWrapRef}
          className="relative mt-8 hidden pl-6 sm:pl-10 lg:block"
        >
>>>>>>> 25817bb (phone view)
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-[1px] bg-border sm:left-[11px]"
          />
          <div
            ref={progressLineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-2 w-[2px] bg-cobalt sm:left-[11px]"
          />

          <div className="divide-y divide-border">
            {experience.map((job, idx) => (
              <article
                key={`${job.company}-${job.role}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative py-8 first:pt-2 last:pb-2 sm:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-10 flex h-3 w-3 items-center justify-center rounded-full bg-cobalt first:top-4 sm:-left-[33px]"
                />

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-4">
                    <p className="text-sm font-medium text-cobalt">
                      {job.period} · {job.type}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-charcoal">
                      {job.company}
                    </h3>
                    <p className="mt-1 text-base font-medium text-charcoal/80">
                      {job.role}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="max-w-[64ch] text-[16px] leading-[1.65] text-charcoal">
                      {job.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-[15.5px] leading-[1.65] text-charcoal/85">
                      {job.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-cobalt" />
                          <span>
                            <EmphasizeMetrics text={bullet} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-5 border-t border-border pt-4 text-sm text-charcoal/75">
                      <span className="font-medium text-charcoal">
                        Technologies:{" "}
                      </span>
                      {job.technologies.join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
