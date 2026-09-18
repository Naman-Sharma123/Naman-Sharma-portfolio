import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ScreenshotPlaceholder from "@/components/ScreenshotPlaceholder";
import { projects, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} | Naman Sharma`,
    description: project.description,
  };
}

function Block({
  heading,
  paragraphs,
}: {
  heading: string;
  paragraphs: string[];
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-12 border-t border-line">
      <div className="lg:col-span-3">
        <Reveal>
          <p className="text-[13.5px] text-muted">{heading}</p>
        </Reveal>
      </div>
      <div className="lg:col-span-8 space-y-5">
        {paragraphs.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p className="text-[16px] leading-relaxed text-paper/65 max-w-[68ch]">
              {p}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="pt-[105px] sm:pt-[115px] pb-16 sm:pb-20">
      <Container>
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-[13.5px] text-paper/55 hover:text-paper transition-colors mb-6 sm:mb-8"
        >
          <ArrowLeft size={14} />
          All Work
        </Link>

        <p className="text-[13.5px] text-blue mb-3">Project {project.number}</p>
        <h1 className="font-display font-medium tracking-[-0.02em] text-[13vw] sm:text-[8vw] lg:text-[5.5vw] leading-[0.98]">
          {project.name}
        </h1>
        <div className="mt-5 flex items-center justify-between gap-8">
          <p className="text-[16px] md:text-[18px] text-paper/60">
            {project.category}
          </p>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="group inline-flex items-center gap-2 shrink-0 text-[15px] text-paper/70 hover:text-blue transition-colors duration-300"
            >
              Visit Live Project
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          )}
        </div>
        <div className="mt-8 sm:mt-10">
          <ScreenshotPlaceholder ratio="aspect-[16/9]" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 sm:mt-10 pb-8 sm:pb-10 border-b border-line">
          <div>
            <p className="text-[12.5px] text-muted mb-1">Role</p>
            <p className="text-[14.5px]">{project.role}</p>
          </div>
          <div className="col-span-2 sm:col-span-2">
            <p className="text-[12.5px] text-muted mb-1">Technology</p>
            <p className="text-[14.5px]">
              {project.technologies.length
                ? project.technologies.join(", ")
                : "—"}
            </p>
          </div>
          {project.result && (
            <div>
              <p className="text-[12.5px] text-muted mb-1">Result</p>
              <p className="text-[14.5px] text-blue">{project.result}</p>
            </div>
          )}
        </div>

        <Block heading="Overview" paragraphs={project.caseStudy.overview} />

        {project.screenshots > 0 && (
          <div className="py-8">
            <ScreenshotPlaceholder ratio="aspect-[16/9]" />
          </div>
        )}

        <Block heading="My Role" paragraphs={project.caseStudy.role} />
        <Block heading="Key Features" paragraphs={project.caseStudy.features} />

        {project.screenshots > 1 && (
          <div className="py-8">
            <ScreenshotPlaceholder ratio="aspect-[16/9]" />
          </div>
        )}

        <Block heading="Challenge" paragraphs={project.caseStudy.challenge} />
        <Block heading="Approach" paragraphs={project.caseStudy.approach} />

        {project.screenshots > 2 && (
          <div className="py-8">
            <ScreenshotPlaceholder ratio="aspect-[16/9]" />
          </div>
        )}

        <Block heading="Result" paragraphs={project.caseStudy.result} />

        <div className="pt-16 mt-8 border-t border-line flex items-center justify-between">
          <span className="text-[13.5px] text-muted">Next Project</span>
          <Link
            href={`/work/${next.slug}`}
            className="group inline-flex items-center gap-3 font-display text-[6vw] sm:text-[3vw] lg:text-[1.8vw] tracking-tight hover:text-blue transition-colors"
          >
            {next.name}
            <ArrowUpRight
              size={20}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </Container>
    </article>
  );
}
