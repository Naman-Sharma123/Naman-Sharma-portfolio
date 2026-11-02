"use client";

import {
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import Container from "./Container";
import { staggerContainer, revealUp, fadeIn } from "@/lib/motion";
import { site } from "@/data/site";

const LINES = ["Full Stack", "Developer."];

/* Shown next to the "Open to work" badge. Edit freely. */
const OPEN_NOTE = "Available for new opportunities";

function RevealLines({ lines, className }: { lines: string[]; className: string }) {
  return (
    <span aria-hidden className={className}>
      {lines.map((line) => (
        <span key={line} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span variants={revealUp} className="block">
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  /* ---------- moon + wire ---------- */
  const sectionRef = useRef<HTMLElement>(null);
  const slotRef = useRef<HTMLDivElement>(null);

  // drag offset of the moon from its resting spot
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // resting centre of the moon, relative to the section
  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  // where the wire is fixed at the top (above the moon on desktop, top-right corner on phones)
  const anchorX = useMotionValue(0);

  const [bounds, setBounds] = useState({ left: 0, right: 0, top: 0, bottom: 0 });
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);

  const measure = useCallback(() => {
    const s = sectionRef.current;
    const m = slotRef.current;
    if (!s || !m) return;
    const sr = s.getBoundingClientRect();
    const mr = m.getBoundingClientRect();
    const r = mr.width / 2;
    const px = mr.left - sr.left + r;
    const py = mr.top - sr.top + r;
    cx.set(px);
    cy.set(py);
    anchorX.set(window.innerWidth < 1024 ? Math.max(px, sr.width - 16) : px);
    setBounds({
      left: -(px - r - 8),
      right: Math.max(0, sr.width - px - r - 8),
      top: -(py - r - 8),
      bottom: sr.height - py - r - 8,
    });
  }, [cx, cy, anchorX]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // The wire: anchored at the top of the page, ends at the moon's centre.
  // It goes slack (bows sideways) when the moon is close / above rest,
  // and pulls taut and straight when stretched.
  const wire = useTransform([x, y, anchorX, cx, cy], ([dx, dy, ax, rx, ry]: number[]) => {
    const ay = 0;
    const ex = rx + dx;
    const ey = ry + dy;
    const len = Math.hypot(ex - ax, ey - ay) || 1;
    const rest = Math.hypot(rx - ax, ry - ay);
    const stretch = len - rest;
    const bow =
      stretch >= 0
        ? Math.max(0, 14 - stretch * 0.1)
        : Math.min(140, 14 - stretch * 0.5);
    const nx = -(ey - ay) / len;
    const ny = (ex - ax) / len;
    const mx = (ax + ex) / 2 + nx * bow;
    const my = (ay + ey) / 2 + ny * bow;
    return `M${ax} ${ay} Q${mx} ${my} ${ex} ${ey}`;
  });

  const release = () => {
    setDragging(false);
    const spring = { type: "spring" as const, stiffness: 130, damping: 6, mass: 1 };
    animate(x, 0, spring);
    animate(y, 0, spring);
  };

  const goToWork = () =>
    document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper"
    >
      {/* ambient glow + faint grid (quiet background so the moon owns the page) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(600px circle at 78% 55%, rgba(201,169,106,0.14), transparent 65%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 96px 100%",
        }}
      />

      {/* the wire (sits behind the text and the moon) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full text-white/45"
      >
        <motion.path
          d={wire}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </svg>

      <Container className="relative z-10 flex flex-1 flex-col pb-5 pt-[76px] sm:pb-8 sm:pt-[84px] lg:pb-10 lg:pt-[88px]">
        <div
          className="
            flex flex-1 flex-col gap-7
            lg:grid lg:grid-cols-[1.5fr_1fr] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-8 lg:gap-y-8
          "
        >
          {/* Open-to-work badge + heading */}
          <div className="order-1 flex flex-col items-start gap-5 sm:gap-8 lg:order-none lg:col-start-1 lg:row-start-1 lg:self-end">
            {/* <motion.a
              href="#contact"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="
                group inline-flex items-center gap-3 rounded-full
                border border-emerald-400/40 bg-emerald-400/10 py-2 pl-3.5 pr-4
                text-[14px] backdrop-blur sm:text-sm
                shadow-[0_0_32px_rgba(52,211,153,0.22)]
                transition-colors hover:border-emerald-300/70 hover:bg-emerald-400/15
              "
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <span className="font-medium text-emerald-200">Open to work</span>
              <span className="hidden text-paper/60 sm:inline">{OPEN_NOTE}</span>
              <ArrowUpRight
                size={14}
                className="text-emerald-200/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </motion.a> */}

            <motion.h1
              variants={staggerContainer(0.08, 0.12)}
              initial="hidden"
              animate="visible"
              aria-label="Full Stack Developer."
              className="
                font-display font-medium leading-[0.93] tracking-[-0.055em]
                text-[18vw] sm:text-[13vw] md:text-[11vw] lg:text-[9.2vw]
              "
            >
              <RevealLines lines={LINES} className="block" />
            </motion.h1>
          </div>

          {/* Moon slot: this is where the moon rests */}
          <div className="order-3 flex flex-1 items-center justify-end pr-1 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-center lg:pr-0">
            <div className="flex flex-col items-center gap-3">
              <div
                ref={slotRef}
                className="relative z-20 h-[168px] w-[168px] sm:h-[190px] sm:w-[190px] lg:h-[210px] lg:w-[210px]"
              >
                {/* slowly turning dashed ring */}
                <motion.span
                  aria-hidden
                  animate={{ rotate: 360 }}
                  transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute -inset-[10px] rounded-full border-[1.5px] border-dashed border-white/35"
                />

                <motion.button
                  type="button"
                  drag
                  dragConstraints={bounds}
                  dragElastic={0.22}
                  dragMomentum={false}
                  style={{ x, y }}
                  onDragStart={() => {
                    setDragging(true);
                    setTouched(true);
                  }}
                  onDragEnd={release}
                  onTap={goToWork}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  data-cursor-hover
                  aria-label="View projects"
                  className="
                    absolute inset-0 touch-none select-none overflow-hidden rounded-full
                    bg-gold text-[#171717]
                    shadow-[0_0_80px_rgba(201,169,106,0.35),inset_-14px_-18px_36px_rgba(0,0,0,0.28)]
                    cursor-grab active:cursor-grabbing
                  "
                >
                  {/* lit edge */}
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(circle_at_30%_26%,rgba(255,255,255,0.45),transparent_55%)]"
                  />
                  {/* craters */}
                  <span aria-hidden className="absolute left-[62%] top-[18%] h-[17%] w-[17%] rounded-full bg-black/10 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.18)]" />
                  <span aria-hidden className="absolute left-[16%] top-[56%] h-[22%] w-[22%] rounded-full bg-black/10 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.18)]" />
                  <span aria-hidden className="absolute left-[58%] top-[68%] h-[11%] w-[11%] rounded-full bg-black/10 shadow-[inset_1px_1px_3px_rgba(0,0,0,0.18)]" />
                  {/* label */}
                  <span className="relative z-10 flex h-full w-full items-center justify-center gap-1 text-[13px] font-medium sm:text-[14px] lg:text-[15px]">
                    View Projects
                    <ArrowUpRight size={15} />
                  </span>
                </motion.button>
              </div>

              <motion.span
                aria-hidden
                animate={{ opacity: touched || dragging ? 0 : 1 }}
                className="text-[11px] tracking-wide text-white/45"
              >
                Pull it. It springs back.
              </motion.span>
            </div>
          </div>

          {/* Info block */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.8, duration: 0.8 }}
            className="order-2 flex flex-col gap-6 lg:order-none lg:col-start-1 lg:row-start-2 lg:self-start"
          >
            <p className="max-w-[80%] text-[19px] leading-snug text-paper/70 sm:max-w-[46ch] sm:text-lg sm:leading-relaxed">
              {site.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/resume"
                className="rounded-full bg-paper px-7 py-3.5 text-[15px] font-medium sm:px-6 sm:py-3 sm:text-sm text-[#171717] transition-colors hover:bg-gold"
              >
                Resume
              </Link>
              <a
                href="#contact"
                className="rounded-full border border-white/25 px-7 py-3.5 text-[15px] font-medium sm:px-6 sm:py-3 sm:text-sm transition-colors hover:border-gold hover:text-gold"
              >
                Contact
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}