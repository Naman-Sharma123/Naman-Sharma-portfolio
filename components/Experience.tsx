"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import EmphasizeMetrics from "./EmphasizeMetrics";
import { experience } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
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
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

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

        <div ref={timelineWrapRef} className="relative mt-8 pl-6 sm:pl-10">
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
