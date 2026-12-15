"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { impactMetrics } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const rows = rowRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!rows.length || !sectionRef.current) return;

      // Row 01 starts visible; rows 02..06 start tucked below and stack in as you scroll
      gsap.set(rows.slice(1), { opacity: 0, y: 36 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${(rows.length - 1) * 260}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
        },
      });

      rows.slice(1).forEach((row, idx) => {
        const metricIndex = idx + 1;
        tl.to(
          row,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          idx * 0.85
        );

        const metric = impactMetrics[metricIndex];
        const numEl = numberRefs.current[metricIndex];
        if (numEl && metric?.numericValue !== undefined) {
          const counter = { val: 0 };
          tl.to(
            counter,
            {
              val: metric.numericValue,
              duration: 0.9,
              ease: "power1.out",
              onUpdate: () => {
                numEl.textContent = Math.round(counter.val).toLocaleString("en-US");
              },
            },
            idx * 0.85
          );
        }
      });

      // Animate row 01 counter when section enters
      const firstMetric = impactMetrics[0];
      const firstEl = numberRefs.current[0];
      if (firstEl && firstMetric?.numericValue !== undefined) {
        const counter = { val: 0 };
        gsap.to(counter, {
          val: firstMetric.numericValue,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
          onUpdate: () => {
            firstEl.textContent = Math.round(counter.val).toLocaleString("en-US");
          },
        });
      }
    });

    return () => mm.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="bg-dark-bg pb-12 pt-[88px] text-dark-text sm:pb-16 sm:pt-[96px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 pb-6 lg:grid-cols-12 lg:items-end lg:pb-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cobalt">02 — Impact</p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white">
              Proof over promises.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="max-w-[44ch] text-[15px] leading-[1.55] text-dark-muted">
              Verified outcomes from production launches, client platforms, and
              data pipelines.
            </p>
          </div>
        </div>

        {/* Concise Rows Stacking Part-by-Part Under Pinned Header */}
        <div className="border-t border-dark-border">
          {impactMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              className="grid grid-cols-1 items-center gap-2 border-b border-dark-border bg-dark-bg py-3.5 sm:py-4 lg:grid-cols-12 lg:gap-6 lg:py-3.5"
            >
              <div className="lg:col-span-1">
                <span className="text-sm font-medium text-cobalt">
                  {String(idx + 1).padStart(2, "0")} /
                </span>
              </div>

              <div className="lg:col-span-3">
                <p className="font-display text-2xl font-normal leading-none tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.1rem]">
                  {metric.prefix && (
                    <span className="text-cobalt">{metric.prefix}</span>
                  )}
                  <span
                    ref={(el) => {
                      numberRefs.current[idx] = el;
                    }}
                  >
                    {metric.numericValue !== undefined
                      ? metric.numericValue.toLocaleString("en-US")
                      : metric.value}
                  </span>
                  {metric.suffix && (
                    <span className="text-cobalt">{metric.suffix}</span>
                  )}
                </p>
              </div>

              <div className="lg:col-span-3">
                <p className="font-display text-base font-medium text-white">
                  {metric.label}
                </p>
              </div>

              <div className="lg:col-span-5">
                <p className="text-[14.5px] leading-[1.45] text-dark-muted">
                  {metric.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
