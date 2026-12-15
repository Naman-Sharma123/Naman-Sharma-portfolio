"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import ProjectGallery from "./ProjectGallery";
import EmphasizeMetrics from "./EmphasizeMetrics";
import { GithubMark } from "./icons";
import { cn } from "@/lib/utils";

export default function ProjectCard({
  project,
  reverse = false,
}: {
  project: Project;
  reverse?: boolean;
}) {
  return (
    <article className="border-t border-border py-10 first:border-t-0 sm:py-12 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Visual Preview: First project (reverse=false) has image on RIGHT; second (reverse=true) has image on LEFT */}
        <div
          className={cn(
            "lg:col-span-7",
            reverse ? "lg:order-1" : "lg:order-2"
          )}
        >
          {project.images?.length ? (
            <div className="bg-beige p-3 sm:p-5">
              <ProjectGallery
                images={project.images}
                projectName={project.name}
                linkHref={`/work/${project.slug}`}
              />
            </div>
          ) : (
            <Link
              href={`/work/${project.slug}`}
              data-cursor-label="Read Case Study"
              className="group block bg-beige p-6 transition-colors hover:bg-beige/80 sm:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
                <span className="text-sm font-medium text-charcoal/80">
                  {project.previewMeta?.domain ?? project.category}
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-medium text-cobalt">
                  Live Production Platform
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </span>
              </div>

              {project.previewMeta && (
                <div className="py-8 sm:py-10">
                  <p className="font-display text-[clamp(2.5rem,5vw,4rem)] font-normal leading-none tracking-[-0.03em] text-charcoal transition-transform duration-500 group-hover:translate-x-1">
                    {project.previewMeta.metric}
                  </p>
                  <p className="mt-2 text-base text-charcoal/80">
                    {project.previewMeta.metricLabel}
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
                    {project.previewMeta.architectureNodes.map((node, i) => (
                      <div key={node}>
                        <span className="block text-xs font-medium text-cobalt">
                          0{i + 1}
                        </span>
                        <span className="mt-1 block text-sm font-medium text-charcoal">
                          {node}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-border pt-4 text-sm text-charcoal/75">
                <span>{project.role}</span>
                <span className="font-medium text-cobalt">
                  Read Case Study →
                </span>
              </div>
            </Link>
          )}
        </div>

        {/* Editorial Details */}
        <div
          className={cn(
            "lg:col-span-5",
            reverse ? "lg:order-2" : "lg:order-1"
          )}
        >
          <p className="text-sm font-medium text-cobalt">
            {project.number} — {project.category}
          </p>

          <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] text-charcoal sm:text-4xl">
            {project.name}
          </h3>
          <p className="mt-2 text-base font-medium text-charcoal/80">
            {project.tagline}
          </p>

          <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.65] text-charcoal/85">
            {project.description}
          </p>

          <ul className="mt-5 space-y-2 border-l-2 border-cobalt/40 pl-4 text-[15px] leading-[1.6] text-charcoal/85">
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <EmphasizeMetrics text={highlight} />
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-4">
            <div>
              <p className="text-sm text-warm-grey">My Role</p>
              <p className="mt-0.5 text-[15px] font-medium text-charcoal">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-sm text-warm-grey">Outcome</p>
              <p className="mt-0.5 text-[15px] font-medium text-cobalt">
                {project.result}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-charcoal/75">
            <span className="font-medium text-charcoal">Stack: </span>
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5">
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-1.5 bg-charcoal px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-cobalt"
            >
              Read Case Study
              <ArrowUpRight size={15} />
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[15px] font-medium text-charcoal underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
              >
                Live Demo
                <ArrowUpRight size={15} />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal/80 transition-colors hover:text-cobalt"
              >
                <GithubMark size={15} />
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
