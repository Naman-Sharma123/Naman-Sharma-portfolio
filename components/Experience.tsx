"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import EmphasizeMetrics from "./EmphasizeMetrics";
import { experience, type ExperienceEntry } from "@/data/experience";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function ExperienceCardBody({
  job,
  index,
  total,
}: {
  job: ExperienceEntry;
  index: number;
  total: number;
}) {
  return (
    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-cobalt">
          {job.period} · {job.type}
        </p>
        <span className="font-mono text-xs text-warm-grey">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
      </div>

      <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-charcoal">
        {job.company}
      </h3>
      <p className="mt-0.5 text-base font-medium text-charcoal/80">
        {job.role}
      </p>

      <p className="mt-4 text-[15px] leading-[1.6] text-charcoal">
        {job.summary}
      </p>

      <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.6] text-charcoal/85">
        {job.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt" />
            <span>
              <EmphasizeMetrics text={bullet} />
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-5">
        <p className="border-t border-border pt-3.5 text-xs leading-relaxed text-charcoal/75 sm:text-sm">
          <span className="font-medium text-charcoal">Technologies: </span>
          {job.technologies.join(" · ")}
        </p>
      </div>
    </div>
  );
}

function ActiveSwipeCard({
  job,
  index,
  total,
  direction,
  canGoNext,
  canGoPrev,
  shouldReduceMotion,
  stackPull,
  onSwipeNext,
  onSwipePrev,
}: {
  job: ExperienceEntry;
  index: number;
  total: number;
  direction: number;
  canGoNext: boolean;
  canGoPrev: boolean;
  shouldReduceMotion: boolean | null;
  stackPull: MotionValue<number>;
  onSwipeNext: () => void;
  onSwipePrev: () => void;
}) {
  const isPresent = useIsPresent();
  const localX = useMotionValue(0);
  const dragRotate = useTransform(localX, [-320, 0, 320], [-11, 0, 11]);
  const dragScale = useTransform(localX, [-320, 0, 320], [0.975, 1, 0.975]);

  useEffect(() => {
    if (!isPresent || shouldReduceMotion) return;
    const unsubscribe = localX.on("change", (latest) => {
      stackPull.set(Math.min(1, Math.abs(latest) / 150));
    });
    return () => unsubscribe();
  }, [isPresent, localX, shouldReduceMotion, stackPull]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      if (canGoNext) onSwipeNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      if (canGoPrev) onSwipePrev();
    }
  };

  return (
    <motion.article
      custom={direction}
      variants={
        shouldReduceMotion
          ? undefined
          : {
              enter: (dir: number) => ({
                scale: 0.955,
                y: 8,
                rotate: dir >= 0 ? -4 : 4,
                opacity: 0.92,
              }),
              center: {
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 310,
                  damping: 28,
                  mass: 0.85,
                },
              },
              exit: (dir: number) => ({
                x: dir >= 0 ? -360 : 360,
                y: 14,
                scale: 0.94,
                rotate: dir >= 0 ? -6 : 6,
                opacity: 0,
                transition: {
                  duration: 0.34,
                  ease: [0.22, 1, 0.36, 1],
                },
              }),
            }
      }
      initial={shouldReduceMotion ? false : "enter"}
      animate={shouldReduceMotion ? undefined : "center"}
      exit={shouldReduceMotion ? undefined : "exit"}
      drag={shouldReduceMotion || !isPresent ? false : "x"}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={{
        left: canGoNext ? 0.55 : 0.14,
        right: canGoPrev ? 0.55 : 0.14,
      }}
      onDragEnd={handleDragEnd}
      style={shouldReduceMotion ? undefined : { x: localX }}
      className={cn(
        "col-start-1 row-start-1 flex select-none touch-pan-y flex-col",
        isPresent
          ? "relative z-30 cursor-grab active:cursor-grabbing"
          : "pointer-events-none z-40"
      )}
    >
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : { rotate: dragRotate, scale: dragScale }
        }
        className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-[#F4F2EC] shadow-[0_14px_34px_rgba(23,23,23,0.10)]"
      >
        <div className="h-[3px] w-full shrink-0 bg-cobalt" />
        <ExperienceCardBody job={job} index={index} total={total} />
      </motion.div>
    </motion.article>
  );
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();
  const isDeckInView = useInView(deckRef, { once: true, amount: 0.2 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const stackPull = useMotionValue(0);
  const back1PullRotate = useTransform(stackPull, [0, 1], [0, 3.3]);
  const back1PullScale = useTransform(stackPull, [0, 1], [1, 1.035]);
  const back1PullX = useTransform(stackPull, [0, 1], [0, 5]);
  const back1PullY = useTransform(stackPull, [0, 1], [0, -5]);

  const back2PullRotate = useTransform(stackPull, [0, 1], [0, -2.3]);
  const back2PullScale = useTransform(stackPull, [0, 1], [1, 1.029]);
  const back2PullX = useTransform(stackPull, [0, 1], [0, -4]);
  const back2PullY = useTransform(stackPull, [0, 1], [0, -4]);

  const goTo = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(experience.length - 1, nextIndex));
    if (clamped === activeIndex) return;
    setDirection(clamped > activeIndex ? 1 : -1);
    setActiveIndex(clamped);
    animate(stackPull, 0, { duration: 0.35, ease: [0.22, 1, 0.36, 1] });
  };

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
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
    });

    return () => mm.revert();
  }, [shouldReduceMotion]);

  const activeJob = experience[activeIndex];
  const back1Index =
    experience.length > 1
      ? activeIndex < experience.length - 1
        ? activeIndex + 1
        : activeIndex - 1
      : -1;
  const back2Index =
    experience.length > 2
      ? experience.findIndex((_, i) => i !== activeIndex && i !== back1Index)
      : -1;
  return (
    <section
      id="experience"
      ref={sectionRef}
      className="overflow-x-clip border-b border-border bg-ivory py-12 text-charcoal sm:py-16 lg:py-20"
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

        {/* Mobile / Tablet: Stacked Swipeable Experience Deck */}
        <div ref={deckRef} className="mt-7 lg:hidden">
          <div className="relative px-2.5 py-4 sm:px-5 sm:py-5">
            <div className="grid grid-cols-1 items-stretch">
              {!shouldReduceMotion && back2Index !== -1 && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    rotate: back2PullRotate,
                    scale: back2PullScale,
                    x: back2PullX,
                    y: back2PullY,
                  }}
                  className="pointer-events-none col-start-1 row-start-1 z-10 flex select-none flex-col"
                >
                  <motion.div
                    initial={{
                      rotate: 0,
                      x: 0,
                      y: 24,
                      scale: 0.94,
                      opacity: 0,
                    }}
                    animate={
                      isDeckInView
                        ? {
                            rotate: 4.5,
                            x: 7,
                            y: 10,
                            scale: 0.925,
                            opacity: 1,
                          }
                        : {
                            rotate: 0,
                            x: 0,
                            y: 24,
                            scale: 0.94,
                            opacity: 0,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 165,
                      damping: 20,
                      mass: 0.9,
                      delay: 0.22,
                    }}
                    className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#C9C5B9] bg-[#DFDCD2] shadow-[0_6px_18px_rgba(23,23,23,0.06)]"
                  >
                    <div className="flex flex-1 flex-col opacity-20">
                      <ExperienceCardBody
                        job={experience[back2Index]}
                        index={back2Index}
                        total={experience.length}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {!shouldReduceMotion && back1Index !== -1 && (
                <motion.div
                  aria-hidden="true"
                  style={{
                    rotate: back1PullRotate,
                    scale: back1PullScale,
                    x: back1PullX,
                    y: back1PullY,
                  }}
                  className="pointer-events-none col-start-1 row-start-1 z-20 flex select-none flex-col"
                >
                  <motion.div
                    initial={{
                      rotate: 0,
                      x: 0,
                      y: 24,
                      scale: 0.94,
                      opacity: 0,
                    }}
                    animate={
                      isDeckInView
                        ? {
                            rotate: -4.5,
                            x: -7,
                            y: 6,
                            scale: 0.955,
                            opacity: 1,
                          }
                        : {
                            rotate: 0,
                            x: 0,
                            y: 24,
                            scale: 0.94,
                            opacity: 0,
                          }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 170,
                      damping: 20,
                      mass: 0.9,
                      delay: 0.14,
                    }}
                    className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#CECAC0] bg-[#E8E5DC] shadow-[0_10px_24px_rgba(23,23,23,0.08)]"
                  >
                    <div className="flex flex-1 flex-col opacity-30">
                      <ExperienceCardBody
                        job={experience[back1Index]}
                        index={back1Index}
                        total={experience.length}
                      />
                    </div>
                  </motion.div>
                </motion.div>
              )}

              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { y: 26, scale: 0.94, opacity: 0 }
                }
                animate={
                  shouldReduceMotion || isDeckInView
                    ? { y: 0, scale: 1, opacity: 1 }
                    : { y: 26, scale: 0.94, opacity: 0 }
                }
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 24,
                  mass: 0.9,
                }}
                className="col-start-1 row-start-1 z-30 grid grid-cols-1 items-stretch"
              >
                <AnimatePresence initial={false} custom={direction}>
                  <ActiveSwipeCard
                    key={`${activeJob.company}-${activeJob.role}`}
                    job={activeJob}
                    index={activeIndex}
                    total={experience.length}
                    direction={direction}
                    canGoNext={activeIndex < experience.length - 1}
                    canGoPrev={activeIndex > 0}
                    shouldReduceMotion={shouldReduceMotion}
                    stackPull={stackPull}
                    onSwipeNext={() => goTo(activeIndex + 1)}
                    onSwipePrev={() => goTo(activeIndex - 1)}
                  />
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Desktop: Vertical Timeline */}
        <div
          ref={timelineWrapRef}
          className="relative mt-8 hidden pl-6 sm:pl-10 lg:block"
        >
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
