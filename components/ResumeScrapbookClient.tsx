"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Download,
  Heart,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Printer,
  Send,
} from "lucide-react";
import Container from "@/components/Container";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { education, qualifications } from "@/data/about";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

type StackBadge = {
  abbr: string;
  label: string;
  detail: string;
  shape: "circle" | "scallop" | "hex" | "squircle" | "burst" | "diamond";
  bg: string;
  textColor?: string;
};

const STACK_BADGES: StackBadge[] = [
  {
    abbr: "Nx",
    label: "Next.js",
    detail: "App Router & SSR",
    shape: "circle",
    bg: "#DF847A",
  },
  {
    abbr: "Ts",
    label: "TypeScript",
    detail: "End-to-end types",
    shape: "scallop",
    bg: "#8A9CE2",
  },
  {
    abbr: "Nd",
    label: "Node.js",
    detail: "APIs & workers",
    shape: "hex",
    bg: "#93C5B6",
  },
  {
    abbr: "Pg",
    label: "PostgreSQL",
    detail: "20k+ property data",
    shape: "squircle",
    bg: "#A384A9",
  },
  {
    abbr: "Sc",
    label: "Scrapers",
    detail: "10+ pipelines",
    shape: "burst",
    bg: "#DE8690",
  },
  {
    abbr: "Rc",
    label: "React",
    detail: "Interactive UI",
    shape: "diamond",
    bg: "#E9C36B",
  },
];

const SKILL_PILLS: { label: string; solid?: boolean }[] = [
  { label: "Full-Stack Architecture", solid: true },
  { label: "Next.js & React" },
  { label: "REST APIs & Node.js" },
  { label: "Web Scraping" },
  { label: "PostgreSQL & MySQL" },
  { label: "System Integration", solid: true },
  { label: "TypeScript" },
  { label: "Sanity CMS" },
  { label: "Docker & Linux Hosting" },
];

const LANGUAGES = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Native" },
];

const INTERESTS = [
  "Full-Stack Systems",
  "Web Automation",
  "Interactive Motion",
  "API Architecture",
  "Data Pipelines",
  "AI & LLM Tooling",
];

function FourPointStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("inline-block shrink-0", className)}
    >
      <path
        fill="currentColor"
        d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
      />
    </svg>
  );
}

function GeometricBadge({ badge }: { badge: StackBadge }) {
  return (
    <div className="group flex flex-col items-center gap-1.5 text-center">
      <div className="relative flex h-[68px] w-[68px] items-center justify-center transition-transform duration-200 group-hover:scale-105 sm:h-[74px] sm:w-[74px]">
        {badge.shape === "circle" && (
          <div
            className="h-full w-full rounded-full shadow-xs"
            style={{ backgroundColor: badge.bg }}
          />
        )}
        {badge.shape === "squircle" && (
          <div
            className="h-[92%] w-[92%] rounded-[18px] shadow-xs"
            style={{ backgroundColor: badge.bg }}
          />
        )}
        {badge.shape === "hex" && (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-xs">
            <path
              d="M46 6 Q50 3 54 6 L88 26 Q92 28 92 33 L92 67 Q92 72 88 74 L54 94 Q50 97 46 94 L12 74 Q8 72 8 67 L8 33 Q8 28 12 26 Z"
              fill={badge.bg}
            />
          </svg>
        )}
        {badge.shape === "scallop" && (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-xs">
            <path
              d="M34 10 C42 2 58 2 66 10 C78 10 90 22 90 34 C98 42 98 58 90 66 C90 78 78 90 66 90 C58 98 42 98 34 90 C22 90 10 78 10 66 C2 58 2 42 10 34 C10 22 22 10 34 10 Z"
              fill={badge.bg}
            />
          </svg>
        )}
        {badge.shape === "burst" && (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-xs">
            <polygon
              fill={badge.bg}
              points="50,3 57,17 70,7 71,22 86,18 81,33 96,35 86,47 98,55 84,61 91,74 76,74 78,89 64,83 59,97 50,86 41,97 36,83 22,89 24,74 9,74 16,61 2,55 14,47 4,35 19,33 14,18 29,22 30,7 43,17"
            />
          </svg>
        )}
        {badge.shape === "diamond" && (
          <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-xs">
            <path
              fill={badge.bg}
              d="M50 3 C57 32 68 43 97 50 C68 57 57 68 50 97 C43 68 32 57 3 50 C32 43 43 32 50 3 Z"
            />
          </svg>
        )}
        <span className="pointer-events-none absolute font-display text-[21px] font-bold tracking-[-0.03em] text-white">
          {badge.abbr}
        </span>
      </div>
      <span className="text-[11.5px] font-medium text-[#1E1E1E]/80">
        {badge.label}
      </span>
    </div>
  );
}

export default function ResumeScrapbookClient({
  resumeExists,
}: {
  resumeExists: boolean;
}) {
  const [liked, setLiked] = useState(true);
  const [saved, setSaved] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#EDEDEA] pb-20 pt-[98px] text-[#1A1A1A] sm:pt-[116px] print:bg-white print:pb-0 print:pt-0">
      {/* Soft pastel aura behind top scrapbook zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[540px] w-[1100px] -translate-x-1/2 opacity-75 print:hidden"
        style={{
          background:
            "radial-gradient(circle at 30% 35%, rgba(236, 206, 214, 0.58) 0%, transparent 48%), radial-gradient(circle at 72% 28%, rgba(206, 204, 236, 0.55) 0%, transparent 45%)",
        }}
      />

      <Container className="resume-page relative z-10 max-w-[1040px]">
        {/* Top Action Strip (Screen only) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1A1A1A]/60">
            <FourPointStar className="h-3 w-3 text-[#315BDB]" />
            <span>Curriculum Vitae · 2026</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#1A1A1A]/20 bg-white/70 px-4 text-[12.5px] font-medium text-[#1A1A1A] transition-colors hover:border-[#1A1A1A]/45 hover:bg-white"
            >
              <Printer size={13} />
              Print
            </button>
            {resumeExists && (
              <a
                href={site.resumeHref}
                download={site.resumeFile}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1A1A1A] px-4.5 text-[12.5px] font-semibold text-white shadow-sm transition-all hover:bg-[#315BDB]"
              >
                <Download size={13} />
                Download PDF
              </a>
            )}
          </div>
        </div>

        {/* HERO SCRAPBOOK HEADER */}
        <div className="grid items-center gap-10 pb-10 lg:grid-cols-[335px_1fr] lg:gap-14">
          {/* Left: Instagram Frame Card + Floating Scrapbook Stickers */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[300px] lg:mx-0"
          >
            {/* Plastic sleeve / paper backing peeking behind card */}
            <div
              aria-hidden="true"
              className="absolute -left-2 -top-3 h-full w-full rotate-[1.8deg] rounded-[10px] border border-white/80 bg-white/50 shadow-[0_6px_18px_rgba(0,0,0,0.06)] backdrop-blur-[2px]"
            />

            {/* Floating side stickers */}
            <div
              aria-hidden="true"
              className="absolute -left-4 top-[44%] z-20 flex h-8 w-8 -rotate-12 items-center justify-center rounded-full border border-[#8E7AB5]/40 bg-[#C7B8DE] font-mono text-[11px] font-bold text-[#3D2E5C] shadow-sm sm:-left-7"
            >
              {"</>"}
            </div>
            <div
              aria-hidden="true"
              className="absolute -left-5 top-[58%] z-20 -rotate-12 rounded-full bg-[#D7848C] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white shadow-sm sm:-left-9"
            >
              2026
            </div>
            <FourPointStar className="absolute -left-4 top-[71%] z-20 h-6 w-6 text-[#7CA0DE] sm:-left-7" />

            {/* Instagram Post Frame */}
            <div className="relative z-10 -rotate-[2.2deg] rounded-[10px] border border-black/10 bg-[#FAFAF8] p-3.5 shadow-[0_18px_38px_rgba(24,24,28,0.12)] transition-transform duration-300 hover:rotate-0">
              {/* IG Header */}
              <div className="mb-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="relative h-6 w-6 overflow-hidden rounded-full border border-black/10 bg-[#E5E3DC]">
                    <Image
                      src="/naman.jpg"
                      alt=""
                      fill
                      className="object-cover object-top"
                      sizes="24px"
                    />
                  </div>
                  <div className="leading-tight">
                    <p className="text-[11px] font-semibold text-[#1A1A1A]">
                      {site.name}
                    </p>
                    <p className="text-[9.5px] text-[#1A1A1A]/55">
                      {site.location}
                    </p>
                  </div>
                </div>
                <MoreHorizontal size={14} className="text-[#1A1A1A]/60" />
              </div>

              {/* Photo */}
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-[4px] bg-[#E5E3DC]">
                <Image
                  src="/naman.jpg"
                  alt={site.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="280px"
                />
              </div>

              {/* IG Footer */}
              <div className="mt-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5 text-[#1A1A1A]">
                    <button
                      type="button"
                      onClick={() => setLiked((v) => !v)}
                      aria-label="Like profile card"
                      className="transition-transform active:scale-90"
                    >
                      <Heart
                        size={15}
                        className={
                          liked ? "fill-[#DF636E] text-[#DF636E]" : "text-[#1A1A1A]"
                        }
                      />
                    </button>
                    <MessageCircle size={15} />
                    <Send size={14} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSaved((v) => !v)}
                    aria-label="Bookmark profile card"
                    className="transition-transform active:scale-90"
                  >
                    <Bookmark
                      size={15}
                      className={
                        saved ? "fill-[#1A1A1A] text-[#1A1A1A]" : "text-[#1A1A1A]"
                      }
                    />
                  </button>
                </div>
                <p className="mt-1.5 text-[10px] font-semibold text-[#1A1A1A]">
                  namansh_dev{" "}
                  <span className="font-normal text-[#1A1A1A]/70">
                    Building end-to-end systems
                  </span>
                </p>
                <p className="mt-0.5 text-[9px] text-[#1A1A1A]/45">
                  {liked ? "8+ launches · 20,000+ properties" : "Add a comment..."}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Name + Intro + Contact + Trait Stickers */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            {/* Name with Lavender Highlight Ribbon + Editorial Italic Accents */}
            <div className="inline-block bg-[#DCD7EC] px-3 py-1 sm:px-4">
              <h1 className="font-display text-[clamp(2.35rem,5.2vw,3.85rem)] font-bold lowercase leading-[0.95] tracking-[-0.04em] text-[#19191C]">
                nam
                <span
                  className="font-normal italic"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  a
                </span>
                n sh
                <span
                  className="font-normal italic"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  a
                </span>
                rm
                <span
                  className="font-normal italic"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  a
                </span>
              </h1>
            </div>

            {/* Bio paragraph */}
            <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.6] text-[#262629] sm:text-[16px]">
              I’m a <strong className="font-semibold">Software Developer</strong>{" "}
              at <strong className="font-semibold">{site.company}</strong> based
              in {site.location}. A{" "}
              <strong className="font-semibold">full-stack engineer</strong> who
              revamps frontend interfaces, backend APIs, scrapers, and databases
              end to end.
            </p>

            {/* Hairline-bordered Contact Strip */}
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#1A1A1A]/35 py-2.5 text-[13.5px] text-[#1A1A1A]">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#315BDB]"
              >
                <Mail size={14} className="shrink-0 text-[#1A1A1A]/75" />
                <span>{site.email}</span>
              </a>

              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#315BDB]"
              >
                <span>GitHub / Naman-Sharma123</span>
                <ArrowUpRight size={13} className="text-[#1A1A1A]/60" />
              </a>

              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#315BDB]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={13} className="text-[#1A1A1A]/60" />
              </a>
            </div>

            {/* Playful Geometric Trait Stickers */}
            <div className="mt-6 flex flex-wrap items-center gap-3.5 sm:gap-4 print:hidden">
              <span className="-rotate-3 rounded-full bg-[#879EE3] px-4 py-1.5 text-[13px] font-medium text-white shadow-xs">
                full-stack
              </span>

              <FourPointStar className="h-4 w-4 text-[#EAC45E]" />

              <span className="translate-y-1 rotate-1 rounded-t-full bg-[#E18791] px-4.5 pb-1.5 pt-2.5 text-[12.5px] font-medium leading-tight text-white shadow-xs">
                detail-oriented
              </span>

              <span className="rotate-6 rounded-[50%] bg-[#8AB987] px-5 py-2 text-[13px] font-medium text-white shadow-xs">
                end-to-end
              </span>

              {/* Loop doodle SVG */}
              <svg
                viewBox="0 0 38 22"
                aria-hidden="true"
                className="h-5 w-8 text-[#7CA0DE]"
              >
                <path
                  d="M3 16 C10 18 22 4 17 3 C12 2 14 15 24 14 C30 13 33 7 36 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>

              <span className="-rotate-3 rounded-[3px] bg-[#DC857C] px-3.5 py-1.5 text-[13px] font-medium text-white shadow-xs">
                problem solver
              </span>

              <span className="relative inline-flex h-[54px] w-[62px] items-center justify-center">
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full text-[#A58BA8]"
                >
                  <path
                    fill="currentColor"
                    d="M34 10 C42 2 58 2 66 10 C78 10 90 22 90 34 C98 42 98 58 90 66 C90 78 78 90 66 90 C58 98 42 98 34 90 C22 90 10 78 10 66 C2 58 2 42 10 34 C10 22 22 10 34 10 Z"
                  />
                </svg>
                <span className="relative z-10 text-center text-[11px] font-medium leading-[1.1] text-white">
                  fast
                  <br />
                  shipper
                </span>
              </span>
            </div>
          </motion.div>
        </div>

        {/* DASHED SCRAPBOOK DIVIDER */}
        <div className="my-2 border-t-2 border-dashed border-[#1A1A1A]/35" />

        {/* TWO-COLUMN EDITORIAL RESUME BODY */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* LEFT COLUMN: Education, Experience, Language */}
          <div className="space-y-11">
            {/* Education + Certifications */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                education
              </h2>

              <div className="mt-5 space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="grid items-start gap-2.5 sm:grid-cols-[152px_1fr] sm:gap-5"
                  >
                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#1A1A1A]/75 px-3 py-1 text-[12px] font-medium text-[#1A1A1A]">
                      <FourPointStar className="h-2.5 w-2.5 text-[#1A1A1A]" />
                      <span>{edu.period}</span>
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-bold leading-snug text-[#1A1A1A]">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] text-[#1A1A1A]/75">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                ))}

                {qualifications.map((cert) => (
                  <div
                    key={cert.exam}
                    className="grid items-start gap-2.5 sm:grid-cols-[152px_1fr] sm:gap-5"
                  >
                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#1A1A1A]/75 px-3 py-1 text-[12px] font-medium text-[#1A1A1A]">
                      <FourPointStar className="h-2.5 w-2.5 text-[#1A1A1A]" />
                      <span>{cert.board} Cert</span>
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-bold leading-snug text-[#1A1A1A]">
                        {cert.exam}
                      </h3>
                      <p className="mt-0.5 text-[13.5px] text-[#1A1A1A]/75">
                        Issued by {cert.board}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                experience
              </h2>

              <div className="mt-5 space-y-6">
                {experience.map((job) => (
                  <article
                    key={`${job.company}-${job.role}-${job.period}`}
                    className="grid items-start gap-2.5 sm:grid-cols-[152px_1fr] sm:gap-5"
                  >
                    <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#1A1A1A]/75 px-3 py-1 text-[11.5px] font-medium text-[#1A1A1A]">
                      <FourPointStar className="h-2.5 w-2.5 shrink-0 text-[#1A1A1A]" />
                      <span>{job.period}</span>
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-bold leading-snug text-[#1A1A1A]">
                        {job.role}
                      </h3>
                      <p className="text-[13.5px] font-medium text-[#315BDB]">
                        {job.company}
                      </p>
                      <ul className="mt-2 space-y-1 text-[13.5px] leading-[1.55] text-[#1A1A1A]/80">
                        {job.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#1A1A1A]/50" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* Languages (matching split capsule style) */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                language
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {LANGUAGES.map((lang) => (
                  <div
                    key={lang.name}
                    className="inline-flex overflow-hidden rounded-full border border-[#1A1A1A]/80 text-[12.5px]"
                  >
                    <span className="bg-[#1A1A1A] px-4 py-1 font-medium text-white">
                      {lang.name}
                    </span>
                    <span className="px-4 py-1 font-medium text-[#1A1A1A]">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN: Skills Pills, Softwares/Stack Card, Selected Projects, Interests */}
          <div className="space-y-10">
            {/* Skills */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                skills
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {SKILL_PILLS.map((pill) => (
                  <span
                    key={pill.label}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-[12.5px] font-medium transition-transform hover:-translate-y-0.5",
                      pill.solid
                        ? "bg-[#1A1A1A] text-white"
                        : "border border-[#1A1A1A]/75 text-[#1A1A1A]"
                    )}
                  >
                    {pill.label}
                  </span>
                ))}
              </div>
            </section>

            {/* Stack & Tools Box (matching the "softwares" dark-header card) */}
            <section>
              <div className="overflow-hidden rounded-[18px] border border-[#1A1A1A]/85 bg-white/35 shadow-[0_6px_18px_rgba(0,0,0,0.03)]">
                <div className="bg-[#1A1A1A] px-5 py-2.5">
                  <h2 className="font-display text-[1.25rem] font-semibold lowercase tracking-[-0.02em] text-white">
                    stack &amp; tools
                  </h2>
                </div>
                <div className="grid grid-cols-3 gap-x-4 gap-y-5 p-5 sm:p-6">
                  {STACK_BADGES.map((badge) => (
                    <GeometricBadge key={badge.abbr} badge={badge} />
                  ))}
                </div>
              </div>
            </section>

            {/* Selected Builds */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                projects
              </h2>

              <div className="mt-4 space-y-3.5">
                {projects.slice(0, 3).map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="group block rounded-xl border border-[#1A1A1A]/15 bg-white/45 px-4 py-3 transition-all hover:border-[#1A1A1A]/40 hover:bg-white/80"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[14px] font-bold text-[#1A1A1A] group-hover:text-[#315BDB]">
                        {project.name}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#315BDB]">
                        {project.result}
                        <ArrowUpRight size={12} />
                      </span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-snug text-[#1A1A1A]/75">
                      {project.tagline}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* Interests */}
            <section>
              <h2 className="font-display text-[1.75rem] font-bold lowercase tracking-[-0.03em] text-[#1A1A1A]">
                interests
              </h2>

              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {INTERESTS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[13.5px] font-medium text-[#1A1A1A]"
                  >
                    <FourPointStar className="h-3 w-3 text-[#1A1A1A]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
