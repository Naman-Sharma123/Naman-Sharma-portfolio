"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "./Container";
import MagneticButton from "./MagneticButton";
import { GithubMark, LinkedinMark } from "./icons";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const flagshipPreviews = [
  {
    slug: "him",
    number: "01",
    name: "HIM World",
    metric: "1,000+ registrations in 24h",
    caption: "HIM World — Interactive fashion-commerce launch experience",
    href: "/work/him",
    primaryImage: "/projects/Him/him-homepage.webp",
    primaryAlt: "HIM World live e-commerce storefront",
    secondaryImage: "/projects/Him/him-characterpage.webp",
    secondaryAlt: "HIM World interactive mannequin showcase",
  },
  {
    slug: "skye-careers",
    number: "02",
    name: "Skye Careers",
    metric: "~20,000 jobs indexed",
    caption: "Skye Careers — Job discovery & multi-source aggregation platform",
    href: "/work/skye-careers",
    primaryImage: "/projects/Skye/skye-homepage.png",
    primaryAlt: "Skye Careers live job discovery platform homepage",
    secondaryImage: "/projects/Skye/skye-jobs.png",
    secondaryAlt: "Skye Careers jobs search and listings view",
  },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeProject = flagshipPreviews[activeIndex];

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !visualRef.current) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      if (!visualRef.current || !sectionRef.current) return;
      gsap.to(visualRef.current, {
        y: -16,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="border-b border-border bg-ivory text-charcoal"
    >
      {/* Mobile / Tablet: Full-bleed School Cupboard Hero with opening door */}
      <div className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[radial-gradient(ellipse_90%_55%_at_45%_28%,#665C73_0%,#4F465B_52%,#373041_100%)] pt-[72px] text-white lg:hidden">
        {/* Subtle weathered matte grain overlay so outer bg matches cupboard texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* Entrance Animation: Single School Cupboard Door Swinging Open */}
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 1.05, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-20 flex [perspective:1300px]"
          >
            <motion.div
              initial={{ rotateY: 0 }}
              animate={{ rotateY: 108 }}
              transition={{
                duration: 0.98,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: "right center",
                backfaceVisibility: "hidden",
              }}
              className="relative flex h-full w-full flex-col justify-between border-y-[8px] border-l-[8px] border-r-[10px] border-[#42394D] bg-[linear-gradient(155deg,#6C627A_0%,#584F66_50%,#433B50_100%)] px-8 py-14 shadow-[inset_16px_0_36px_rgba(18,14,24,0.45),inset_-10px_0_24px_rgba(255,255,255,0.08)]"
            >
              {/* Embossed Top Cupboard Louver Vents */}
              <div className="mx-auto mt-6 w-44 space-y-2.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-2.5 w-full rounded-[2px] bg-[#3E364A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.16)]"
                  />
                ))}
              </div>

              {/* Center Nameplate & Left-side Locker Handle/Latch */}
              <div className="relative flex items-center justify-center">
                <div className="absolute -left-3 flex items-center gap-2">
                  <div className="h-16 w-4 rounded-sm border border-white/15 bg-[#2A2334] shadow-[0_6px_14px_rgba(0,0,0,0.5)]" />
                  <div className="h-6 w-2 rounded-full bg-[#685F77] shadow-inner" />
                </div>

                <div className="rounded border border-white/15 bg-[#3A3246]/90 px-5 py-2 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]">
                  <p className="font-mono text-xs tracking-[0.26em] text-[#F4E7A7]/85">
                    NAMAN · 01
                  </p>
                </div>
              </div>

              {/* Embossed Bottom Cupboard Louver Vents */}
              <div className="mx-auto mb-6 w-44 space-y-2.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-2.5 w-full rounded-[2px] bg-[#3E364A] shadow-[inset_0_2px_3px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.16)]"
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Open School Cupboard: Real Weathered Left Bay + Real 3D Bent Right Gate */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0.45, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-center px-2 py-3 sm:px-4"
        >
          <div className="relative flex w-full items-stretch shadow-[0_22px_48px_rgba(12,9,18,0.52)]">
            {/* LEFT: Real Weathered Cupboard Bay (Poster, Software Developer, Bios, Shelf Items) */}
            <div className="relative aspect-[492/910] w-[62%] overflow-hidden">
              <Image
                src="/naman-bay.jpg"
                alt="Naman — Software Developer school cupboard interior with portrait, bio, books, and tablet"
                fill
                priority
                quality={95}
                sizes="(max-width: 640px) 62vw, 300px"
                className="object-fill"
              />
            </div>

            {/* RIGHT: Real Weathered 3D Bent Open Locker Gate */}
            <div className="relative -mb-[5%] -mt-[4%] flex w-[38%] [perspective:900px]">
              <motion.div
                initial={
                  shouldReduceMotion
                    ? false
                    : { rotateY: -32, opacity: 0.8 }
                }
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="relative h-full w-full drop-shadow-[12px_16px_24px_rgba(6,4,12,0.55)]"
              >
                <div
                  className="relative h-full w-full overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(0% 5%, 96% 0.5%, 96% 99.5%, 0% 94.5%)",
                  }}
                >
                  <Image
                    src="/naman-gate.jpg"
                    alt="Locker door with Next.js, React, TypeScript, Node.js, and GitHub stickers"
                    fill
                    priority
                    quality={95}
                    sizes="(max-width: 640px) 38vw, 200px"
                    className="object-fill"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Hero CTAs: Explore My Work + Resume */}
        <div className="relative z-10 mx-auto w-full max-w-[480px] shrink-0 px-3 pb-6 pt-2 sm:px-4">
          <div className="flex items-center gap-3">
            <MagneticButton className="flex-[1.35]">
              <a
                href="#work"
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#5B82F5]/60 bg-[linear-gradient(180deg,#3D69EA_0%,#2951CC_100%)] px-4 py-3 text-[15px] font-medium tracking-[-0.01em] text-white shadow-[0_10px_24px_rgba(24,52,150,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </MagneticButton>

            <MagneticButton className="flex-1">
              <a
                href={site.resumeHref}
                download={site.resumeFile}
                className="group flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-[linear-gradient(180deg,#554B63_0%,#41394E_100%)] px-4 py-3 text-[15px] font-medium tracking-[-0.01em] text-white shadow-[0_8px_20px_rgba(10,8,16,0.42),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all hover:border-[#F4E7A7]/60 hover:text-[#F4E7A7] active:scale-[0.98]"
              >
                <span>Resume</span>
                <Download
                  size={15}
                  className="text-[#F4E7A7] transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>

      <Container className="pb-10 pt-10 sm:pb-14 lg:pb-16 lg:pt-[104px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* LEFT COLUMN (Desktop): Sticky intro block glides down on scroll */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:sticky lg:top-[104px] lg:col-span-4 lg:block lg:self-start"
          >
            <div className="border-b border-border pb-6">
              <p className="font-display text-lg font-medium text-charcoal">
                {site.name}
              </p>
              <p className="mt-1 text-[15px] text-charcoal/80">
                {site.role} at{" "}
                <span className="font-medium text-charcoal">
                  {site.company}
                </span>
              </p>
              <p className="mt-1 text-sm text-warm-grey">
                {site.employmentNote} · {site.location}
              </p>
            </div>

            <p className="mt-6 text-[16px] leading-[1.65] text-charcoal/90">
              {site.heroSupporting}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton>
                <a
                  href="#work"
                  className="inline-flex min-h-11 items-center gap-2 bg-cobalt px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-cobalt-hover"
                >
                  Explore My Work
                  <ArrowUpRight size={16} />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={site.resumeHref}
                  download={site.resumeFile}
                  className="inline-flex min-h-11 items-center gap-2 border border-charcoal/25 px-4 py-2.5 text-[15px] font-medium text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  Resume
                  <Download size={15} />
                </a>
              </MagneticButton>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5 text-[14px] font-medium text-charcoal/80">
              <a
                href="#contact"
                className="underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
              >
                Contact
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
              >
                <GithubMark size={15} />
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-cobalt"
              >
                <LinkedinMark size={15} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Headline + Visual + Flagship selector directly underneath */}
          <div className="flex flex-col lg:col-span-8">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-[clamp(2.4rem,5.4vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.03em] text-charcoal"
            >
              Imagining what&apos;s{" "}
              <span className="font-medium text-cobalt">possible.</span>
              <br />
              Engineering what{" "}
              <span className="font-medium text-cobalt">matters.</span>
            </motion.h1>

            <motion.div
              ref={visualRef}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.18,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-8 lg:mt-10"
            >
              <Link
                href={activeProject.href}
                data-cursor-label={`View ${activeProject.name}`}
                className="group block bg-beige p-4 transition-colors hover:bg-beige/80 sm:p-5"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProject.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.4 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-12"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-ivory sm:col-span-8">
                      <Image
                        src={activeProject.primaryImage}
                        alt={activeProject.primaryAlt}
                        fill
                        priority
                        quality={95}
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="relative hidden aspect-[4/5] overflow-hidden bg-ivory sm:col-span-4 sm:block">
                      <Image
                        src={activeProject.secondaryImage}
                        alt={activeProject.secondaryAlt}
                        fill
                        priority
                        quality={95}
                        sizes="26vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 pt-1">
                  <p className="text-[15px] font-medium text-charcoal">
                    {activeProject.caption}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-cobalt">
                    Read case study
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Flagship work selector directly under the image — switches preview on hover */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-border pt-4 sm:grid-cols-2 sm:gap-8">
              {flagshipPreviews.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <Link
                    key={item.slug}
                    href={item.href}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onFocus={() => setActiveIndex(idx)}
                    className={cn(
                      "group flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b-2 pb-2.5 text-[15px] transition-colors",
                      isActive
                        ? "border-cobalt font-medium text-cobalt"
                        : "border-transparent text-charcoal hover:text-cobalt"
                    )}
                  >
                    <span>
                      {item.number} — {item.name}
                    </span>
                    <span
                      className={cn(
                        "text-sm transition-colors",
                        isActive
                          ? "text-cobalt"
                          : "text-warm-grey group-hover:text-cobalt"
                      )}
                    >
                      {item.metric}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
