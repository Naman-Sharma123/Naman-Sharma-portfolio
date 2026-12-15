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
      className="border-b border-border bg-ivory pb-10 pt-[88px] text-charcoal sm:pb-14 sm:pt-[104px] lg:pb-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* LEFT COLUMN: Sticky intro block glides down on scroll */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-[104px] lg:col-span-4 lg:self-start"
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
<<<<<<< HEAD
                  download="Naman's-Resume.pdf"
=======
                  download={site.resumeFile}
>>>>>>> 25817bb (phone view)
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
