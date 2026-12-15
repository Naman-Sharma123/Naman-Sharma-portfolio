"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import { impactMetrics } from "@/data/experience";

gsap.registerPlugin(ScrollTrigger);
<<<<<<< HEAD

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
=======
ScrollTrigger.config({ ignoreMobileResize: true });

function formatMetricNumber(value: number) {
  return Math.round(value).toLocaleString("en-US");
}

export default function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
  const listViewportRef = useRef<HTMLDivElement>(null);
  const rowsTrackRef = useRef<HTMLDivElement>(null);
>>>>>>> 25817bb (phone view)
  const numberRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
<<<<<<< HEAD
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
=======
    const restoreNumbers = () => {
      impactMetrics.forEach((metric, idx) => {
        const el = numberRefs.current[idx];
        if (el && metric.numericValue !== undefined) {
          el.textContent = formatMetricNumber(metric.numericValue);
        }
      });
    };

    if (shouldReduceMotion || !sectionRef.current) {
      restoreNumbers();
      return;
    }

    const setupPinnedStack = (isMobile: boolean) => {
      const sectionEl = sectionRef.current;
      const listViewportEl = listViewportRef.current;
      const rowsTrackEl = rowsTrackRef.current;
      const rows = rowRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!sectionEl || !rows.length) return;

      if (isMobile && listViewportEl && rowsTrackEl) {
        gsap.set(sectionEl, {
          display: "flex",
          flexDirection: "column",
          height: "calc(100svh - 72px)",
          overflow: "hidden",
          paddingTop: 12,
          paddingBottom: 16,
        });
        gsap.set(listViewportEl, { overflow: "hidden" });
      }

      const getMaxShiftUpTo = (upToMetricIndex: number) => {
        if (!isMobile || !listViewportEl || !rowsTrackEl) return 0;
        const availableHeight = listViewportEl.clientHeight;
        let maxShift = 0;
        for (let i = 1; i <= upToMetricIndex; i++) {
          const r = rows[i];
          if (!r) continue;
          const rowBottom = r.offsetTop + r.offsetHeight + 24;
          const needed = Math.max(0, rowBottom - availableHeight);
          if (needed > maxShift) maxShift = needed;
        }
        return maxShift;
      };

      // Desktop: row 01 starts visible, rows 02..06 rise from below.
      // Mobile: row 01 enters from left on arrival, rows 02..06 alternate right/left under pinned header.
      if (isMobile) {
        rows.slice(1).forEach((row, idx) => {
          const metricIndex = idx + 1;
          const fromX = metricIndex % 2 === 0 ? -48 : 48;
          gsap.set(row, { opacity: 0, x: fromX, y: 0 });
        });
      } else {
        gsap.set(rows.slice(1), { opacity: 0, x: 0, y: 36 });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: isMobile ? "top 72px" : "top top",
          end: `+=${(rows.length - 1) * (isMobile ? 160 : 260)}`,
          pin: true,
          scrub: isMobile ? 0.4 : 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
>>>>>>> 25817bb (phone view)
        },
      });

      rows.slice(1).forEach((row, idx) => {
        const metricIndex = idx + 1;
<<<<<<< HEAD
=======
        const stepTime = idx * 0.85;

>>>>>>> 25817bb (phone view)
        tl.to(
          row,
          {
            opacity: 1,
<<<<<<< HEAD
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
=======
            x: 0,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
          },
          stepTime
        );

        // On smaller viewports, pan the list upward as later rows stack in so none clip off-screen
        if (isMobile && rowsTrackEl) {
          tl.to(
            rowsTrackEl,
            {
              y: () => -getMaxShiftUpTo(metricIndex),
              duration: 0.85,
              ease: "power2.out",
            },
            stepTime
          );
        }

        const metric = impactMetrics[metricIndex];
        const numEl = numberRefs.current[metricIndex];
        if (numEl && metric?.numericValue !== undefined) {
          const targetValue = metric.numericValue;
          const counter = { val: 0 };
          tl.fromTo(
            counter,
            { val: 0 },
            {
              val: targetValue,
              duration: 0.9,
              ease: "power1.out",
              immediateRender: false,
              onUpdate: () => {
                numEl.textContent = formatMetricNumber(counter.val);
              },
            },
            stepTime
>>>>>>> 25817bb (phone view)
          );
        }
      });

<<<<<<< HEAD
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
=======
      // Row 01 entrance + counter when section enters
      const firstRow = rows[0];
      if (isMobile && firstRow) {
        gsap.fromTo(
          firstRow,
          { opacity: 0, x: -48 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 80%",
              once: true,
            },
          }
        );
      }

      const firstMetric = impactMetrics[0];
      const firstEl = numberRefs.current[0];
      if (firstEl && firstMetric?.numericValue !== undefined) {
        const targetValue = firstMetric.numericValue;
        const counter = { val: 0 };
        gsap.fromTo(
          counter,
          { val: 0 },
          {
            val: targetValue,
            duration: 0.9,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 78%",
              once: true,
            },
            onUpdate: () => {
              firstEl.textContent = formatMetricNumber(counter.val);
            },
            onComplete: () => {
              firstEl.textContent = formatMetricNumber(targetValue);
            },
          }
        );
      }

      return () => {
        restoreNumbers();
      };
    };

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => setupPinnedStack(false));
    mm.add("(max-width: 1023px)", () => setupPinnedStack(true));

    let cancelled = false;
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          ScrollTrigger.refresh();
        }
      });
    }

    return () => {
      cancelled = true;
      mm.revert();
      restoreNumbers();
    };
>>>>>>> 25817bb (phone view)
  }, [shouldReduceMotion]);

  return (
    <section
      id="impact"
      ref={sectionRef}
<<<<<<< HEAD
      className="bg-dark-bg pb-12 pt-[88px] text-dark-text sm:pb-16 sm:pt-[96px] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-4 pb-6 lg:grid-cols-12 lg:items-end lg:pb-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cobalt">02 — Impact</p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white">
=======
      className="scroll-mt-[72px] bg-dark-bg pb-8 pt-4 text-dark-text sm:pb-10 sm:pt-6 lg:flex lg:min-h-[100svh] lg:scroll-mt-0 lg:flex-col lg:justify-center lg:py-20"
    >
      <Container className="flex min-h-0 flex-1 flex-col lg:block lg:flex-none">
        <div className="grid shrink-0 grid-cols-1 gap-2 pb-3.5 lg:grid-cols-12 lg:items-end lg:gap-4 lg:pb-8">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-cobalt">02 — Impact</p>
            <h2 className="mt-1 font-display text-[clamp(1.85rem,3.6vw,3rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white">
>>>>>>> 25817bb (phone view)
              Proof over promises.
            </h2>
          </div>
          <div className="lg:col-span-5">
<<<<<<< HEAD
            <p className="max-w-[44ch] text-[15px] leading-[1.55] text-dark-muted">
=======
            <p className="max-w-[44ch] text-[14.5px] leading-[1.5] text-white/75 sm:text-[15px]">
>>>>>>> 25817bb (phone view)
              Verified outcomes from production launches, client platforms, and
              data pipelines.
            </p>
          </div>
        </div>

        {/* Concise Rows Stacking Part-by-Part Under Pinned Header */}
<<<<<<< HEAD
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
=======
        <div
          ref={listViewportRef}
          className="min-h-0 flex-1 border-t border-dark-border lg:flex-none lg:overflow-visible"
        >
          <div ref={rowsTrackRef} className="relative pb-6 lg:pb-0">
            {impactMetrics.map((metric, idx) => (
              <div
                key={metric.label}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                className="grid grid-cols-1 items-center gap-1.5 border-b border-dark-border bg-dark-bg py-3.5 sm:py-4 lg:grid-cols-12 lg:gap-6 lg:py-3.5"
              >
                <div className="flex items-baseline gap-3 lg:contents">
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
                          ? formatMetricNumber(metric.numericValue)
                          : metric.value}
                      </span>
                      {metric.suffix && (
                        <span className="text-cobalt">{metric.suffix}</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <p className="font-display text-base font-medium text-white">
                    {metric.label}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[14.5px] leading-[1.5] text-white/80 lg:text-dark-muted">
                    {metric.context}
                  </p>
                </div>
              </div>
            ))}
          </div>
>>>>>>> 25817bb (phone view)
        </div>
      </Container>
    </section>
  );
}
