"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import ScreenshotPlaceholder from "./ScreenshotPlaceholder";
import Reveal from "./Reveal";
import { cn } from "@/lib/utils";

export default function ProjectCard({
  project,
  reverse = false,
}: {
  project: Project;
  reverse?: boolean;
}) {
  return (
    <article className="border-t border-line py-7 sm:py-9 md:py-12 last:border-b">
      <div
        className={cn(
          "grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 md:gap-10 items-center",
          reverse && "md:[direction:rtl]",
        )}
      >
        <div className={cn("md:col-span-7", reverse && "[direction:ltr]")}>
          <Reveal>
            <Link
              href={project.isPlaceholder ? "#" : `/work/${project.slug}`}
              className={cn(
                "group block",
                project.isPlaceholder && "pointer-events-none",
              )}
              aria-disabled={project.isPlaceholder}
            >
              <motion.div whileHover="hover" initial="rest" animate="rest">
                <motion.div
                  variants={{
                    rest: { scale: 1 },
                    hover: { scale: 1.02 },
                  }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  {project.image ? (
                    <div className="flex justify-center">
                      <Image
                        src={project.image}
                        alt={`${project.name} project screenshot`}
                        width={1200}
                        height={750}
                        sizes="(max-width: 768px) 100vw, 58vw"
                        className="w-full h-auto rounded-[20px] object-contain"
                      />
                    </div>
                  ) : (
                    <ScreenshotPlaceholder
                      label={
                        project.isPlaceholder
                          ? "COMING SOON"
                          : "PROJECT SCREENSHOT"
                      }
                      ratio="aspect-[16/9]"
                    />
                  )}
                </motion.div>
              </motion.div>
            </Link>
          </Reveal>
        </div>

        <div className={cn("md:col-span-5", reverse && "[direction:ltr]")}>
          <Reveal delay={0.1}>
            <span className="text-[13px] sm:text-[13.5px] text-muted">
              {project.number}
            </span>
            <h3 className="font-display font-medium tracking-tight text-[9vw] xs:text-[8vw] sm:text-[5vw] md:text-[4vw] lg:text-[2.6vw] leading-[1.05] mt-2 sm:mt-3">
              {project.name}
            </h3>
            <p className="text-[13.5px] text-blue mt-2">{project.category}</p>

            <p className="mt-6 text-[15.5px] leading-relaxed text-paper/60 max-w-[46ch]">
              {project.description}
            </p>

            {project.result && (
              <p className="mt-6 font-display text-[1.6rem] leading-tight text-paper">
                {project.result}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((t) => (
                <span
                  key={t}
                  className="text-[12.5px] text-paper/55 border border-line rounded-full px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>

            {!project.isPlaceholder ? (
              <Link
                href={`/work/${project.slug}`}
                className="group mt-9 inline-flex items-center gap-2 text-[14px] font-medium border-b border-paper/30 pb-1 hover:border-blue hover:text-blue transition-colors"
              >
                View Case Study
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            ) : (
              <span className="mt-9 inline-flex items-center gap-2 text-[14px] text-muted">
                Case study coming soon
              </span>
            )}
          </Reveal>
        </div>
      </div>
    </article>
  );
}
