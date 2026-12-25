"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Layers,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "@/components/Container";
import ResumeContactDeck from "@/components/ResumeContactDeck";
import PlaylistShelf from "@/components/PlaylistShelf";
import { aboutIntro, education, qualifications } from "@/data/about";
import { aboutExperience as experience } from "@/data/about-experience";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function WorkSectionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M100 100a12 12 0 0 1 12-12h32a12 12 0 0 1 0 24h-32a12 12 0 0 1-12-12m136-32v128a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20V68a20 20 0 0 1 20-20h36v-8a28 28 0 0 1 28-28h48a28 28 0 0 1 28 28v8h36a20 20 0 0 1 20 20M100 48h56v-8a4 4 0 0 0-4-4h-48a4 4 0 0 0-4 4ZM44 72v35.23A180.06 180.06 0 0 0 128 128a180 180 0 0 0 84-20.78V72Zm168 120v-58.06A204.3 204.3 0 0 1 128 152a204.2 204.2 0 0 1-84-18.06V192Z"
      />
    </svg>
  );
}

function EduSectionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="m249.8 85.49l-116-64a12 12 0 0 0-11.6 0l-116 64a12 12 0 0 0 0 21l21.8 12v47.76a19.9 19.9 0 0 0 5.09 13.32C46.63 194.7 77 220 128 220a136.9 136.9 0 0 0 40-5.75V240a12 12 0 0 0 24 0v-35.88a119.5 119.5 0 0 0 30.91-24.51a19.9 19.9 0 0 0 5.09-13.32v-47.76l21.8-12a12 12 0 0 0 0-21ZM128 45.71L219.16 96L186 114.3a2 2 0 0 1-.18-.12l-52-28.69a12 12 0 0 0-11.6 21l39 21.49L128 146.3L36.84 96ZM128 196c-40.42 0-64.65-19.07-76-31.27v-33l70.2 38.74a12 12 0 0 0 11.6 0l34.2-18.83v37.23a110.5 110.5 0 0 1-40 7.13m76-31.27a93 93 0 0 1-12 10.81v-37.15l12-6.62Z"
      />
    </svg>
  );
}

function CertSectionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M216 40H40a16 16 0 0 0-16 16v128a16 16 0 0 0 16 16h112v32a8 8 0 0 0 12.44 6.66L192 220.43l27.56 18.23A8 8 0 0 0 232 232v-34.56A16 16 0 0 0 232 184V56a16 16 0 0 0-16-16M72 96h64a8 8 0 0 1 0 16H72a8 8 0 0 1 0-16m48 48H72a8 8 0 0 1 0-16h48a8 8 0 0 1 0 16m96 73.06l-19.56-12.95a8 8 0 0 0-8.88 0L168 217.06v-36.7a44 44 0 0 0 48 0ZM192 164a28 28 0 1 1 28-28a28 28 0 0 1-28 28m40-108v41.15a44 44 0 0 0-80 0V184H40V56Z"
      />
    </svg>
  );
}

function WorkBadge({ company, role }: { company: string; role: string }) {
  const isAcolyte = company.toLowerCase().includes("acolyte");
  const isIntern = role.toLowerCase().includes("intern");

  if (isAcolyte && !isIntern) {
    return (
      <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#111317] text-white">
        <Building2 size={20} strokeWidth={2} />
      </div>
    );
  }
  if (isAcolyte) {
    return (
      <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#007AFF] text-white">
        <Code2 size={20} strokeWidth={2} />
      </div>
    );
  }
  return (
    <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#4F46E5] text-white">
      <Cpu size={20} strokeWidth={2} />
    </div>
  );
}

function CertBadge({ board }: { board: string }) {
  const isUdemy = board.toLowerCase().includes("udemy");
  if (isUdemy) {
    return (
      <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#A435F0] text-white">
        <Layers size={19} strokeWidth={2} />
      </div>
    );
  }
  return (
    <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#0284C7] text-white">
      <Database size={19} strokeWidth={2} />
    </div>
  );
}

function WorkAndEducationContent() {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      {/* Work Section */}
      <div>
        <div className="mb-3.5 flex items-center gap-2 text-[14px] font-medium text-[#0E1011]">
          <WorkSectionIcon className="h-[18px] w-[18px] text-[#0E1011]" />
          <span>Work</span>
        </div>
        <ul className="space-y-3.5">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.role}`}
              className="grid grid-cols-[44px_1fr_auto] items-center gap-3.5"
            >
              <WorkBadge company={job.company} role={job.role} />
              <div className="min-w-0">
                <b className="block truncate text-[15px] font-medium text-[#0E1011]">
                  {job.company}
                </b>
                <span className="block truncate text-[13px] text-[rgba(14,16,17,0.62)]">
                  {job.role}
                </span>
              </div>
              <em className="whitespace-nowrap text-[12px] not-italic text-[rgba(14,16,17,0.62)]">
                {job.period}
              </em>
            </li>
          ))}
        </ul>
      </div>

      {/* Education Section */}
      <div>
        <div className="mb-3.5 flex items-center gap-2 text-[14px] font-medium text-[#0E1011]">
          <EduSectionIcon className="h-[18px] w-[18px] text-[#0E1011]" />
          <span>Education</span>
        </div>
        <ul className="space-y-3.5">
          {education.map((entry) => (
            <li
              key={entry.degree}
              className="grid grid-cols-[44px_1fr_auto] items-center gap-3.5"
            >
              <div className="kb-app-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-[11px] bg-[#0F172A] text-white">
                <GraduationCap size={20} strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <b className="block truncate text-[15px] font-medium text-[#0E1011]">
                  {entry.institution}
                </b>
                <span className="block truncate text-[13px] text-[rgba(14,16,17,0.62)]">
                  {entry.degree}
                </span>
              </div>
              <em className="whitespace-nowrap text-[12px] not-italic text-[rgba(14,16,17,0.62)]">
                {entry.period}
              </em>
            </li>
          ))}
        </ul>
      </div>

      {/* Certifications Section */}
      <div>
        <div className="mb-3.5 flex items-center gap-2 text-[14px] font-medium text-[#0E1011]">
          <CertSectionIcon className="h-[18px] w-[18px] text-[#0E1011]" />
          <span>Certifications</span>
        </div>
        <ul className="space-y-3.5">
          {qualifications.map((q) => (
            <li
              key={q.exam}
              className="grid grid-cols-[44px_1fr_auto] items-center gap-3.5"
            >
              <CertBadge board={q.board} />
              <div className="min-w-0">
                <b className="block truncate text-[15px] font-medium text-[#0E1011]">
                  {q.exam}
                </b>
                <span className="block truncate text-[13px] text-[rgba(14,16,17,0.62)]">
                  {q.board}
                </span>
              </div>
              <em className="whitespace-nowrap text-[12px] font-medium not-italic text-[#007AFF]">
                Verified
              </em>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function AboutDeckClient() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const featuredProjects = projects.slice(0, 2);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const runwayEl = runwayRef.current;
      const viewportEl = viewportRef.current;
      const stripEl = stripRef.current;
      if (!runwayEl || !viewportEl || !stripEl) return;

      const getMaxX = () =>
        Math.max(0, stripEl.scrollWidth - viewportEl.clientWidth);

      const syncHeight = () => {
        const dist = getMaxX();
        runwayEl.style.height = `calc(100svh - 72px + ${dist}px)`;
        ScrollTrigger.refresh();
      };

      const tween = gsap.to(stripEl, {
        x: () => -getMaxX(),
        ease: "none",
        scrollTrigger: {
          trigger: runwayEl,
          start: "top 72px",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      const ro = new ResizeObserver(syncHeight);
      ro.observe(stripEl);
      ro.observe(viewportEl);
      syncHeight();

      return () => {
        ro.disconnect();
        tween.kill();
        runwayEl.style.height = "";
      };
    });

    return () => mm.revert();
  }, [shouldReduceMotion]);

  return (
    <div className="kb-deck-bg pt-[72px]">
      {/* Desktop: Horizontal scroll-driven gallery strip (kiabai.me/#about style) */}
      <div
        ref={runwayRef}
        className={cn(
          "hidden lg:block",
          shouldReduceMotion ? "overflow-x-auto py-12" : "relative"
        )}
      >
        <div
          ref={viewportRef}
          className={cn(
            shouldReduceMotion
              ? ""
              : "sticky top-[72px] flex h-[calc(100svh-72px)] flex-col justify-center overflow-hidden"
          )}
        >
          <div
            ref={stripRef}
            className="flex h-[min(570px,calc(100svh-150px))] w-max items-stretch gap-16 px-14 xl:px-20"
          >
            {/* 01: Portrait Well + Matching Chibi */}
            <section className="relative mr-10 flex shrink-0 items-stretch">
              <div className="kb-inset-well aspect-[2/3] h-full rounded-[36px] p-[14px]">
                <div className="kb-photo-vignette relative h-full w-full overflow-hidden rounded-[24px] bg-[#E5E3DC]">
                  <Image
                    src="/naman.jpg"
                    alt={site.name}
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="360px"
                  />
                </div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/naman-chibi.webp"
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none absolute -right-[62px] bottom-[2px] z-20 h-[38%] w-auto select-none drop-shadow-[-10px_12px_12px_rgba(20,40,50,0.24)]"
              />
            </section>

            {/* 02: Clean Short Intro (no skills, crisp kiabai.me typography & contrast) */}
            <section className="flex w-[440px] shrink-0 flex-col justify-between py-1">
              <div>
                <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[rgba(14,16,17,0.62)]">
                  About
                </p>
                <h1 className="kb-display mt-2 text-[46px] font-normal leading-[1.05] tracking-[-0.02em] text-[#0E1011]">
                  {site.name}
                </h1>
                <p className="mt-3 max-w-[34ch] text-[18.5px] font-normal leading-[1.42] text-[#0E1011]">
                  {aboutIntro.headline}
                </p>
              </div>

              <div className="space-y-4 text-[15.5px] font-normal leading-[1.6] text-[#0E1011]">
                {aboutIntro.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {/* 03: Résumé & contact */}
            <section className="flex w-[440px] shrink-0 flex-col py-1">
              <ResumeContactDeck className="h-full justify-between" />
            </section>

            {/* 04: Work, Education & Certifications */}
            <section className="flex w-[540px] shrink-0 flex-col py-1">
              <WorkAndEducationContent />
            </section>

            {/* 05: My playlist (15-song interactive vinyl shelf + Spotify player) */}
            <section className="flex w-[440px] shrink-0 flex-col py-1">
              <PlaylistShelf />
            </section>

            {/* 06: Selected Work */}
            <section className="flex w-[620px] shrink-0 flex-col justify-between py-1 pr-6">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[14px] font-medium text-[#0E1011]">
                  Selected Work
                </span>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1 text-[14px] font-medium text-[#007AFF] hover:underline"
                >
                  View all projects
                  <ArrowUpRight size={15} />
                </Link>
              </div>

              <div className="mt-4 grid flex-1 grid-cols-2 gap-5">
                {featuredProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    className="kb-raised group flex flex-col justify-between rounded-[16px] p-4 transition-transform duration-300 ease-out hover:-translate-y-1"
                  >
                    <div>
                      {project.images?.[0] ? (
                        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#E5E3DC]">
                          <Image
                            src={project.images[0]}
                            alt={project.name}
                            fill
                            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            sizes="280px"
                          />
                        </div>
                      ) : project.previewMeta ? (
                        <div className="flex aspect-[16/10] flex-col justify-between rounded-[10px] bg-[#EAE7DF] p-3.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[rgba(14,16,17,0.55)]">
                            {project.previewMeta.domain}
                          </span>
                          <div>
                            <p className="kb-display text-2xl font-semibold leading-none text-[#0E1011]">
                              {project.previewMeta.metric}
                            </p>
                            <p className="mt-1 text-[11px] text-[rgba(14,16,17,0.62)]">
                              {project.previewMeta.metricLabel}
                            </p>
                          </div>
                        </div>
                      ) : null}
                      <h2 className="kb-display mt-3.5 text-xl font-medium text-[#0E1011]">
                        {project.name}
                      </h2>
                      <p className="mt-1 text-[12.5px] font-medium text-[#007AFF]">
                        {project.result}
                      </p>
                      <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.5] text-[rgba(14,16,17,0.72)]">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[rgba(14,16,17,0.1)] pt-2.5 text-[12.5px] font-medium text-[#007AFF]">
                      <span className="truncate">{project.category}</span>
                      <ArrowUpRight size={14} className="shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Subtle horizontal progress indicator */}
          {!shouldReduceMotion && (
            <div className="pointer-events-none mx-auto mt-5 flex w-full max-w-[1400px] items-center justify-between gap-6 px-14 xl:px-20">
              <div className="relative h-[2px] flex-1 overflow-hidden bg-[rgba(14,16,17,0.1)]">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left scale-x-0 bg-[#007AFF]"
                />
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[rgba(14,16,17,0.55)]">
                Scroll to explore →
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Mobile / Tablet: Clean Vertical Stack with Scroll-in-from-Right Reveals */}
      <Container className="space-y-12 py-10 lg:hidden">
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative mx-auto max-w-[320px]">
            <div className="kb-inset-well aspect-[3/4] w-full rounded-[32px] p-3">
              <div className="kb-photo-vignette relative h-full w-full overflow-hidden rounded-[22px] bg-[#E5E3DC]">
                <Image
                  src="/naman.jpg"
                  alt={site.name}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="320px"
                />
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/naman-chibi.webp"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="pointer-events-none absolute -right-4 -bottom-2 z-20 h-[36%] w-auto select-none drop-shadow-[-8px_10px_10px_rgba(20,40,50,0.24)]"
            />
          </div>

          <div className="mt-7">
            <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-[rgba(14,16,17,0.62)]">
              About
            </p>
            <h1 className="kb-display mt-1.5 text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-[#0E1011]">
              {site.name}
            </h1>
            <p className="mt-3 text-[18px] font-normal leading-[1.4] text-[#0E1011]">
              {aboutIntro.headline}
            </p>
            <div className="mt-4 space-y-3 text-[15px] font-normal leading-[1.6] text-[#0E1011]">
              {aboutIntro.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <ResumeContactDeck />
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <WorkAndEducationContent />
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <PlaylistShelf />
        </motion.section>

        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[14px] font-medium text-[#0E1011]">
              Selected Work
            </span>
            <Link
              href="/work"
              className="inline-flex items-center gap-1 text-[14px] font-medium text-[#007AFF]"
            >
              View all
              <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/${project.slug}`}
                className="kb-raised block rounded-[16px] p-4"
              >
                {project.images?.[0] ? (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[#E5E3DC]">
                    <Image
                      src={project.images[0]}
                      alt={project.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 640px) 92vw, 45vw"
                    />
                  </div>
                ) : project.previewMeta ? (
                  <div className="flex aspect-[16/10] flex-col justify-between rounded-[10px] bg-[#EAE7DF] p-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[rgba(14,16,17,0.55)]">
                      {project.previewMeta.domain}
                    </span>
                    <div>
                      <p className="kb-display text-2xl font-semibold leading-none text-[#0E1011]">
                        {project.previewMeta.metric}
                      </p>
                      <p className="mt-1 text-[11.5px] text-[rgba(14,16,17,0.62)]">
                        {project.previewMeta.metricLabel}
                      </p>
                    </div>
                  </div>
                ) : null}
                <h2 className="kb-display mt-3.5 text-xl font-medium text-[#0E1011]">
                  {project.name}
                </h2>
                <p className="mt-1 text-[12.5px] font-medium text-[#007AFF]">
                  {project.result}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-[1.5] text-[rgba(14,16,17,0.72)]">
                  {project.description}
                </p>
              </Link>
            ))}
          </div>
        </motion.section>
      </Container>
    </div>
  );
}
