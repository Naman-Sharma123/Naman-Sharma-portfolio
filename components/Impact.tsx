"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Container from "./Container";
import PixelRobotCanvas from "./PixelRobotCanvas";
import { cn } from "@/lib/utils";

type ImpactLabCard = {
  id: string;
  index: string;
  tag: string;
  metric: string;
  subtitle: string;
  projectTitle: string;
  storyHeadline: string;
  storyDetail: string;
  href: string;
  baseTilt: number;
};

const LAB_CARDS: ImpactLabCard[] = [
  {
    id: "projects-shipped",
    index: "01",
    tag: "PROJECTS",
    metric: "8+",
    subtitle: "SHIPPED",
    projectTitle: "CLIENT DELIVERY",
    storyHeadline: "Projects shipped",
    storyDetail:
      "Client websites, platforms, and internal tools brought to life.",
    href: "#work",
    baseTilt: -3,
  },
  {
    id: "acolyte-properties",
    index: "02",
    tag: "ACOLYTE",
    metric: "20,000+",
    subtitle: "PROPERTIES",
    projectTitle: "ACOLYTE LIVING",
    storyHeadline: "Properties connected",
    storyDetail:
      "Dynamic property data integrated into Acolyte Living across listings, CRM, and operations.",
    href: "/work/acolyte-living",
    baseTilt: 3,
  },
  {
    id: "skye-jobs",
    index: "03",
    tag: "SKYE",
    metric: "~20,000",
    subtitle: "JOBS COLLECTED",
    projectTitle: "SKYE CAREERS",
    storyHeadline: "Jobs collected",
    storyDetail:
      "Gathered in one Skye Careers development run alongside Resume Studio and ATS scoring.",
    href: "/work/skye-careers",
    baseTilt: -2.5,
  },
  {
    id: "scrapers-built",
    index: "04",
    tag: "PIPELINES",
    metric: "10+",
    subtitle: "SCRAPERS BUILT",
    projectTitle: "DATA COLLECTION",
    storyHeadline: "Scrapers built",
    storyDetail:
      "Automated data collection pipelines, including authenticated sign-in workflows.",
    href: "/work/acolyte-living",
    baseTilt: 3.5,
  },
  {
    id: "neuronexus-speed",
    index: "05",
    tag: "FRONTEND",
    metric: "30%",
    subtitle: "FASTER DASHBOARD",
    projectTitle: "NEURONEXUS",
    storyHeadline: "Faster dashboard load",
    storyDetail:
      "State and REST rendering improvements for 50+ active dashboard users.",
    href: "#experience",
    baseTilt: -3,
  },
];

type CardBodyState = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  scale: number;
  dragging: boolean;
  hovered: boolean;
  dragStartX: number;
  dragStartY: number;
  pointerStartX: number;
  pointerStartY: number;
  movedDist: number;
  lastMoveT: number;
};

export default function Impact() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [robotSignal, setRobotSignal] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerStageRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  const bodiesRef = useRef<CardBodyState[]>(
    LAB_CARDS.map((c) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      rot: c.baseTilt,
      vRot: 0,
      scale: 0.94,
      dragging: false,
      hovered: false,
      dragStartX: 0,
      dragStartY: 0,
      pointerStartX: 0,
      pointerStartY: 0,
      movedDist: 0,
      lastMoveT: 0,
    }))
  );
  const orbitClockRef = useRef(0);
  const selectedRef = useRef(0);

  useEffect(() => {
    selectedRef.current = selectedIdx;
  }, [selectedIdx]);

  const handleRobotHop = useCallback(() => {
    setRobotSignal((n) => n + 1);
    setSelectedIdx((prev) => (prev + 1) % LAB_CARDS.length);

    bodiesRef.current.forEach((b, i) => {
      if (b.dragging) return;
      const angle = Math.atan2(b.y, b.x) || (i / LAB_CARDS.length) * Math.PI * 2;
      b.vx += Math.cos(angle) * 260;
      b.vy += Math.sin(angle) * 200;
      b.vRot += (i % 2 === 0 ? 1 : -1) * 90;
    });
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let disposed = false;
    let raf = 0;
    let onScreen = true;
    let lastTime = performance.now();

    let burstDone = false;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const e = entries[entries.length - 1];
              onScreen = e?.isIntersecting ?? true;
              if (onScreen && !burstDone && !shouldReduceMotion) {
                burstDone = true;
                bodiesRef.current.forEach((b, i) => {
                  const angle = (i / LAB_CARDS.length) * Math.PI * 2 - 1.9;
                  b.x = Math.cos(angle) * 70;
                  b.y = Math.sin(angle) * 50;
                  b.vx = Math.cos(angle) * 240;
                  b.vy = Math.sin(angle) * 180;
                  b.scale = 0.65;
                });
              }
            },
            { threshold: 0.2 }
          )
        : null;
    if (io) io.observe(stage);

    const step = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(step);
      if (!onScreen) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.033);
      lastTime = now;

      const stageW = stage.clientWidth;
      const stageH = stage.clientHeight;
      if (stageW < 100 || stageH < 100) return;

      const bodies = bodiesRef.current;
      const anyHeld = bodies.some((b) => b.hovered || b.dragging);

      if (!shouldReduceMotion && !anyHeld) {
        orbitClockRef.current += dt * 0.12;
      }

      const rx = Math.min(240, Math.max(175, stageW * 0.36));
      const ry = Math.min(142, Math.max(112, stageH * 0.35));
      const ptr = pointerStageRef.current;

      if (!shouldReduceMotion) {
        for (let i = 0; i < bodies.length; i++) {
          for (let j = i + 1; j < bodies.length; j++) {
            const a = bodies[i];
            const b = bodies[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 1;
            const minSep = 156;
            if (dist < minSep) {
              const push = ((minSep - dist) / minSep) * 480 * dt;
              const nx = dx / dist;
              const ny = dy / dist;
              if (!a.dragging) {
                a.vx -= nx * push;
                a.vy -= ny * push;
              }
              if (!b.dragging) {
                b.vx += nx * push;
                b.vy += ny * push;
              }
            }
          }
        }
      }

      bodies.forEach((b, i) => {
        const el = cardRefs.current[i];
        if (!el) return;

        const baseAngle = (i / LAB_CARDS.length) * Math.PI * 2 - 1.9;
        const theta = baseAngle + orbitClockRef.current;
        const bob = shouldReduceMotion
          ? 0
          : Math.sin(orbitClockRef.current * 4 + i * 1.4) * 5;

        let targetX = Math.cos(theta) * rx;
        let targetY = Math.sin(theta) * ry + bob;

        if (!shouldReduceMotion && ptr.active && !b.dragging && !b.hovered) {
          const dx = targetX - ptr.x;
          const dy = targetY - ptr.y;
          const d = Math.hypot(dx, dy);
          if (d > 1 && d < 140) {
            const strength = (1 - d / 140) * 20;
            targetX += (dx / d) * strength;
            targetY += (dy / d) * strength;
          }
        }

        const targetScale =
          b.dragging || b.hovered || selectedRef.current === i ? 1.04 : 1;

        if (!b.dragging) {
          if (shouldReduceMotion) {
            b.x = targetX;
            b.y = targetY;
            b.rot = LAB_CARDS[i].baseTilt;
            b.scale = targetScale;
          } else {
            const stiffness = 58;
            const damping = 9.5;
            const ax = (targetX - b.x) * stiffness - b.vx * damping;
            const ay = (targetY - b.y) * stiffness - b.vy * damping;
            b.vx += ax * dt;
            b.vy += ay * dt;
            b.x += b.vx * dt;
            b.y += b.vy * dt;

            const cDist = Math.hypot(b.x, b.y) || 1;
            if (cDist < 108) {
              const pushOut = (108 - cDist) * 14 * dt;
              b.vx += (b.x / cDist) * pushOut * 60;
              b.vy += (b.y / cDist) * pushOut * 60;
            }

            const targetRot =
              LAB_CARDS[i].baseTilt + Math.max(-8, Math.min(8, b.vx * 0.012));
            const aRot = (targetRot - b.rot) * 90 - b.vRot * 11;
            b.vRot += aRot * dt;
            b.rot += b.vRot * dt;

            b.scale += (targetScale - b.scale) * Math.min(1, dt * 10);
          }
        } else {
          const targetRot = Math.max(-12, Math.min(12, b.vx * 0.016));
          b.rot += (targetRot - b.rot) * Math.min(1, dt * 12);
          b.scale += (1.06 - b.scale) * Math.min(1, dt * 14);
        }

        el.style.transform = `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(
          2
        )}px, 0) rotate(${b.rot.toFixed(2)}deg) scale(${b.scale.toFixed(3)})`;
      });
    };

    raf = requestAnimationFrame(step);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, [shouldReduceMotion]);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    pointerStageRef.current = {
      x: e.clientX - (rect.left + rect.width / 2),
      y: e.clientY - (rect.top + rect.height / 2),
      active: true,
    };
  };

  const handleStagePointerLeave = () => {
    pointerStageRef.current.active = false;
  };

  const handleCardPointerDown = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    if (e.button !== 0) return;
    const b = bodiesRef.current[idx];
    const el = cardRefs.current[idx];
    if (!b || !el) return;

    el.setPointerCapture(e.pointerId);
    b.dragging = true;
    b.dragStartX = b.x;
    b.dragStartY = b.y;
    b.pointerStartX = e.clientX;
    b.pointerStartY = e.clientY;
    b.movedDist = 0;
    b.lastMoveT = e.timeStamp;
    b.vx = 0;
    b.vy = 0;
  };

  const handleCardPointerMove = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const b = bodiesRef.current[idx];
    if (!b || !b.dragging) return;

    const now = e.timeStamp;
    const dt = Math.max(0.008, (now - b.lastMoveT) / 1000);
    const nextX = b.dragStartX + (e.clientX - b.pointerStartX);
    const nextY = b.dragStartY + (e.clientY - b.pointerStartY);

    b.vx = Math.max(-1400, Math.min(1400, (nextX - b.x) / dt));
    b.vy = Math.max(-1400, Math.min(1400, (nextY - b.y) / dt));
    b.x = nextX;
    b.y = nextY;
    b.movedDist = Math.hypot(
      e.clientX - b.pointerStartX,
      e.clientY - b.pointerStartY
    );
    b.lastMoveT = now;
  };

  const handleCardPointerUp = (
    idx: number,
    e: React.PointerEvent<HTMLDivElement>
  ) => {
    const b = bodiesRef.current[idx];
    const el = cardRefs.current[idx];
    if (!b) return;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
    const wasClick = b.movedDist < 7;
    b.dragging = false;

    if (wasClick) {
      setSelectedIdx(idx);
      setRobotSignal((n) => n + 1);
    }
  };

  const activeCard = LAB_CARDS[selectedIdx];

  return (
    <section
      id="impact"
      className="relative overflow-hidden border-b border-dark-border bg-dark-bg py-8 text-dark-text sm:py-10 lg:py-11"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    >
      <Container>
        <p className="text-sm font-medium text-cobalt">02 — Impact</p>

        <div className="mt-3 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.15rem,4vw,3.3rem)] font-normal leading-[1.06] tracking-[-0.03em] text-white">
              A few things{" "}
              <span className="font-medium text-cobalt">I&apos;ve built.</span>
            </h2>

            <p className="mt-3.5 max-w-[36ch] text-[15.5px] leading-[1.6] text-dark-muted">
              Real projects, real users, and a few numbers I&apos;m proud of.
            </p>

            <a
              href="#work"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-white/85 underline decoration-white/20 underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
            >
              <span>See selected work</span>
              <ArrowDownRight
                size={15}
                className="text-cobalt transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
          </div>

          {/* Right Interactive Stage (Desktop) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div
              ref={stageRef}
              onPointerMove={handleStagePointerMove}
              onPointerLeave={handleStagePointerLeave}
              className="relative flex h-[375px] w-full items-center justify-center select-none"
            >
              {/* Single subtle architectural floor ellipse */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[250px] w-[460px] rounded-[999px] border border-white/[0.06]"
              />

              {/* Central Pixel Robot */}
              <div className="relative z-10">
                <PixelRobotCanvas
                  reactSignal={robotSignal}
                  onHop={handleRobotHop}
                />
              </div>

              {/* 5 Floating, Orbiting, Draggable Spring Cards */}
              {LAB_CARDS.map((card, idx) => {
                const isSelected = selectedIdx === idx;
                return (
                  <div
                    key={card.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onPointerEnter={() => {
                      bodiesRef.current[idx].hovered = true;
                    }}
                    onPointerLeave={() => {
                      bodiesRef.current[idx].hovered = false;
                    }}
                    onPointerDown={(e) => handleCardPointerDown(idx, e)}
                    onPointerMove={(e) => handleCardPointerMove(idx, e)}
                    onPointerUp={(e) => handleCardPointerUp(idx, e)}
                    onPointerCancel={(e) => handleCardPointerUp(idx, e)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedIdx(idx);
                        setRobotSignal((n) => n + 1);
                      }
                    }}
                    aria-pressed={isSelected}
                    className={cn(
                      "absolute left-1/2 top-1/2 -ml-[78px] -mt-[46px] w-[156px] cursor-grab touch-none rounded-[10px] border px-4 py-3 shadow-[0_14px_30px_rgba(0,0,0,0.35)] transition-colors duration-200 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt",
                      isSelected
                        ? "z-30 border-cobalt bg-cobalt text-white"
                        : "z-20 border-white/12 bg-[#1F1F1F]/95 text-white hover:border-white/30"
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono text-[9.5px] uppercase tracking-[0.12em]",
                        isSelected ? "text-white/80" : "text-white/45"
                      )}
                    >
                      {card.index} / {card.tag}
                    </p>
                    <p className="mt-1 font-display text-[1.55rem] font-semibold leading-none tracking-[-0.03em] text-white">
                      {card.metric}
                    </p>
                    <p
                      className={cn(
                        "mt-1.5 inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.1em]",
                        isSelected ? "text-white/90" : "text-white/65"
                      )}
                    >
                      <span>{card.subtitle}</span>
                      <ArrowUpRight size={10} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Stage */}
          <div className="lg:hidden">
            <div className="relative flex items-center justify-center py-2">
              <PixelRobotCanvas
                reactSignal={robotSignal}
                onHop={handleRobotHop}
              />
            </div>

            <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {LAB_CARDS.map((card, idx) => {
                const isSelected = selectedIdx === idx;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
                    transition={
                      shouldReduceMotion
                        ? undefined
                        : {
                            duration: 3.2 + (idx % 3) * 0.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.25,
                          }
                    }
                    onClick={() => {
                      setSelectedIdx(idx);
                      setRobotSignal((n) => n + 1);
                    }}
                    aria-pressed={isSelected}
                    className={cn(
                      "rounded-[10px] border p-3 text-left transition-colors",
                      isSelected
                        ? "border-cobalt bg-cobalt text-white"
                        : "border-white/12 bg-[#1F1F1F] text-white"
                    )}
                  >
                    <p
                      className={cn(
                        "font-mono text-[9.5px] uppercase tracking-[0.12em]",
                        isSelected ? "text-white/80" : "text-white/45"
                      )}
                    >
                      {card.index} / {card.tag}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold leading-none tracking-tight text-white">
                      {card.metric}
                    </p>
                    <p
                      className={cn(
                        "mt-1 font-mono text-[9.5px] uppercase tracking-[0.1em]",
                        isSelected ? "text-white/90" : "text-white/65"
                      )}
                    >
                      {card.subtitle} ↗
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Spotlight Detail Row */}
        <div className="mt-5 border-t border-dark-border pt-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 items-center gap-3 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                  {activeCard.index} / {activeCard.projectTitle}
                </p>
              </div>
              <div className="md:col-span-8">
                <h3 className="font-display text-base font-medium text-white sm:text-lg">
                  {activeCard.storyHeadline}
                </h3>
                <p className="mt-0.5 text-[14px] leading-relaxed text-dark-muted">
                  {activeCard.storyDetail}
                </p>
              </div>
              <div className="md:col-span-1 md:flex md:justify-end">
                <Link
                  href={activeCard.href}
                  aria-label={`Open ${activeCard.projectTitle}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Compact Card Switcher */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
          <div className="flex items-center gap-1.5">
            {LAB_CARDS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setRobotSignal((n) => n + 1);
                }}
                aria-label={`Select ${c.projectTitle}`}
                className={cn(
                  "rounded px-2 py-0.5 transition-colors",
                  selectedIdx === idx
                    ? "bg-cobalt text-white"
                    : "text-white/45 hover:text-white"
                )}
              >
                {c.index}
              </button>
            ))}
          </div>
          <span>Drag cards or click the robot</span>
        </div>
      </Container>
    </section>
  );
}
