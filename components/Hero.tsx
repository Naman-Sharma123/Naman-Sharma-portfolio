"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CornerDownLeft, X } from "lucide-react";
import ClayRobot from "./ClayRobot";
import Container from "./Container";
import { site } from "@/data/site";

type BuddyReply = {
  title: string;
  answer: string;
  ctaLabel: string;
  ctaHref: string;
  isExternal?: boolean;
};

const QUICK_CHIPS = [
  "Acolyte Living role",
  "Featured projects",
  "Contact & resume",
] as const;

function answerBuddyQuery(raw: string): BuddyReply {
  const q = raw.toLowerCase();

  if (
    q.includes("acolyte") ||
    q.includes("experience") ||
    q.includes("work") ||
    q.includes("role") ||
    q.includes("job") ||
    q.includes("intern")
  ) {
    return {
      title: "Acolyte Living · Software Developer",
      answer:
        "Full-time Software Developer (following May–Nov 2026 internship). Revamped the platform across 20,000+ property records, shipped 8+ client projects, built 10+ scrapers, and engineered a 20,000 emails/min AMP pipeline.",
      ctaLabel: "See Experience",
      ctaHref: "#experience",
    };
  }

  if (
    q.includes("project") ||
    q.includes("him") ||
    q.includes("skye") ||
    q.includes("algo") ||
    q.includes("build") ||
    q.includes("case")
  ) {
    return {
      title: "Selected Engineering Work",
      answer:
        "Highlights include HIM World (1,000+ launch registrations in 24h, 360° draggable mannequins, Razorpay), Skye Careers (~20,000 jobs indexed in PostgreSQL), and Algorithm Visualizer.",
      ctaLabel: "Explore Projects",
      ctaHref: "#work",
    };
  }

  if (
    q.includes("skill") ||
    q.includes("stack") ||
    q.includes("tech") ||
    q.includes("react") ||
    q.includes("next") ||
    q.includes("node") ||
    q.includes("ai") ||
    q.includes("tool") ||
    q.includes("capabilit")
  ) {
    return {
      title: "Core Stack & Capabilities",
      answer:
        "Next.js, React, TypeScript, Tailwind CSS, GSAP, Three.js on the frontend; Node.js, Express, REST APIs, PostgreSQL, MySQL, Prisma, Sanity CMS, Docker, AWS, and LLM/RAG tooling on the backend.",
      ctaLabel: "View Capabilities",
      ctaHref: "#capabilities",
    };
  }

  if (
    q.includes("contact") ||
    q.includes("resume") ||
    q.includes("cv") ||
    q.includes("email") ||
    q.includes("hire") ||
    q.includes("reach") ||
    q.includes("linkedin") ||
    q.includes("github")
  ) {
    return {
      title: "Contact & Resume",
      answer: `Based in ${site.location}. Reach Naman directly at ${site.email}, or open the interactive resume and PDF.`,
      ctaLabel: "Open Resume",
      ctaHref: "/resume",
    };
  }

  if (
    q.includes("about") ||
    q.includes("education") ||
    q.includes("college") ||
    q.includes("srm") ||
    q.includes("degree")
  ) {
    return {
      title: "Education & Background",
      answer:
        "B.Tech in Computer Science Engineering at SRM Institute of Science and Technology (2022–2026), building production web systems from discovery to deployment.",
      ctaLabel: "Read About Me",
      ctaHref: "/about",
    };
  }

  return {
    title: "Naman Sharma · Software Developer",
    answer:
      "Naman builds production web applications, full-stack systems, and interactive experiences at Acolyte Living. Ask about his role, HIM World, Skye Careers, skills, or contact info.",
    ctaLabel: "Explore Work",
    ctaHref: "#work",
  };
}

export default function Hero() {
  const [query, setQuery] = useState("");
  const [reply, setReply] = useState<BuddyReply | null>(null);
  const [interactSignal, setInteractSignal] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const triggerBuddy = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setReply(answerBuddyQuery(trimmed));
    setInteractSignal((n) => n + 1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    triggerBuddy(query);
  };

  const handleChipClick = (chip: string) => {
    setQuery(chip);
    triggerBuddy(chip);
  };

  return (
    <section
      aria-label="Hero"
      className="relative h-[100svh] min-h-[640px] max-h-[1080px] w-full overflow-hidden border-b border-border"
      style={{
        background:
          "linear-gradient(180deg, #DDE1E6 0%, #E7EAEE 56%, #F0F2F4 100%)",
      }}
    >
      {/* Subtle studio floor horizon sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-[#E5E8EC]/80 via-transparent to-transparent"
      />

      {/* Mobile Top Spec Strip — fills upper frame cleanly under navbar */}
      <div className="pointer-events-none absolute inset-x-0 top-[82px] z-30 md:hidden">
        <Container className="flex items-start justify-between gap-3 font-mono text-[10px] uppercase leading-[1.55] tracking-[0.13em] text-[#2B3038]/80">
          <div>
            <p className="font-semibold text-[#111317]">{site.role}</p>
            <p>Next.js · TS · React · Node</p>
            <p>8+ Client Projects</p>
          </div>
          <div className="text-right">
            <p>{site.location}</p>
            <p className="text-[#2B3038]/60">Tap robot to hop</p>
          </div>
        </Container>
      </div>

      {/* Giant Backdrop Name behind the Clay Robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex select-none items-center justify-center pb-[46%] sm:pb-14 md:pb-8"
      >
        <h1 className="w-full text-center font-display text-[clamp(4.8rem,24.5vw,23.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.045em] text-[#111317]">
          NAMAN
        </h1>
      </div>

      {/* WebGL2 Interactive Clay Robot Buddy (transparent layer so it stands in front of NAMAN) */}
      <div className="absolute inset-0 z-20">
        <ClayRobot
          transparent
          background={{
            top: "#DDE1E6",
            bottom: "#F0F2F4",
            shadow: "#4E5C6A",
            shadowDepth: 48,
          }}
          colors={{
            clay: "#E5E8EC",
            visor: "#0D1017",
            eyes: "#FFFFFF",
          }}
          scale={isMobile ? 108 : 84}
          placement={
            isMobile
              ? { x: 0, y: -5, angle: 0, tilt: 0 }
              : { x: 16, y: 2, angle: 0, tilt: 0 }
          }
          animate
          delay={0.12}
          walk
          walkSpeed={5}
          wave
          blink
          glance={5}
          interactSignal={interactSignal}
          response={{
            track: "page",
            headTurn: 7,
            eyeTravel: 6,
            followSpeed: 6,
            hop: 6,
          }}
          advanced={{
            cameraDistance: 30,
            sunAngle: 90,
            sunElevation: 22,
            sunStrength: 1.05,
            skyStrength: 1,
            shadowSoftness: 6,
            occlusion: 1,
            eyeGlow: 0.7,
            gradientCurve: 1.3,
          }}
        />
      </div>

      {/* Foreground HUD: Bottom-Left Info + Bottom-Right Buddy Prompt */}
      <Container className="pointer-events-none relative z-30 flex h-full flex-col justify-end pb-6 pt-24 sm:pb-8 lg:pb-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          {/* Bottom-Left Developer Spec Block (Desktop) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="hidden font-mono text-[11px] uppercase leading-[1.7] tracking-[0.14em] text-[#2B3038]/85 md:block"
          >
            <p className="font-medium text-[#111317]">{site.role}</p>
            <p>Next.js · TypeScript · React · Node</p>
            <p>8+ Client Projects</p>
            <p>{site.location}</p>
            <p className="mt-3 text-[10.5px] text-[#2B3038]/60">
              Click the robot to hop · Scroll for impact
            </p>
          </motion.div>

          {/* Bottom-Right Interactive Buddy Prompt */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto w-full md:w-[395px]"
          >
            <AnimatePresence mode="wait">
              {reply && (
                <motion.div
                  key={reply.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                  transition={{ duration: 0.22 }}
                  className="mb-3 rounded-lg border border-[#111317]/12 bg-white/85 p-3.5 shadow-[0_12px_32px_rgba(17,19,23,0.08)] backdrop-blur-md"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cobalt">
                      {reply.title}
                    </p>
                    <button
                      type="button"
                      onClick={() => setReply(null)}
                      aria-label="Close buddy reply"
                      className="-mr-1 -mt-1 flex h-6 w-6 items-center justify-center rounded text-[#111317]/50 transition-colors hover:bg-black/5 hover:text-[#111317]"
                    >
                      <X size={13} />
                    </button>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-[#111317]/85">
                    {reply.answer}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between border-t border-black/10 pt-2">
                    <Link
                      href={reply.ctaHref}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-cobalt hover:underline"
                    >
                      {reply.ctaLabel}
                      <ArrowUpRight size={13} />
                    </Link>
                    <Link
                      href="/#contact"
                      className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#111317]/60 hover:text-[#111317]"
                    >
                      Contact →
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <h2 className="font-display text-[1.45rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111317] sm:text-[1.75rem]">
              Let the robot
              <br />
              walk you through.
            </h2>

            <form
              onSubmit={handleSubmit}
              className="mt-3 flex items-center gap-2 border-b border-[#111317]/25 pb-2 transition-colors focus-within:border-[#111317]"
            >
              <input
                type="text"
                maxLength={60}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about skills, projects, or contact..."
                aria-label="Ask the robot buddy about Naman's work"
                className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#111317] placeholder:text-[#2B3038]/55 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question to robot"
                className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-[#2B3038]/65 transition-colors hover:text-[#111317]"
              >
                <span>{query.length}/60</span>
                <CornerDownLeft size={12} />
              </button>
            </form>

            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="rounded-md border border-[#111317]/10 bg-white/65 px-2.5 py-1 text-[12px] font-medium text-[#111317]/85 shadow-xs backdrop-blur-xs transition-all hover:border-[#111317]/25 hover:bg-white hover:text-[#111317]"
                >
                  {chip}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
