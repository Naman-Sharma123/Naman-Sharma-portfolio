import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import ProjectGallery from "@/components/ProjectGallery";
import { GithubMark } from "@/components/icons";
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

function CaseStudyBlock({
  index,
  heading,
  paragraphs,
}: {
  index: string;
  heading: string;
  paragraphs: string[];
}) {
  return (
    <section className="grid grid-cols-1 gap-6 border-t border-border py-10 lg:grid-cols-12 lg:py-12">
      <div className="lg:col-span-4">
        <span className="font-mono text-xs text-cobalt">{index}</span>
        <h2 className="mt-1 font-display text-xl font-medium text-charcoal">
          {heading}
        </h2>
      </div>
      <div className="lg:col-span-8">
        <ul className="space-y-4 text-[16px] leading-relaxed text-warm-grey">
          {paragraphs.map((p) => (
            <li key={p} className="flex max-w-[68ch] gap-3">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-cobalt" />
              <span className="text-charcoal/85">{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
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
    <article className="bg-ivory pb-16 pt-[96px] text-charcoal sm:pt-[112px]">
      <Container>
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-warm-grey transition-colors hover:text-cobalt"
        >
          <ArrowLeft size={14} />
          All Projects
        </Link>

        <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
          Case Study {project.number} · {project.category}
        </p>

        <h1 className="mt-3 font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-charcoal sm:text-6xl lg:text-7xl">
          {project.name}
        </h1>

        <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
          <p className="max-w-[56ch] text-base leading-relaxed text-warm-grey sm:text-lg">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover"
              >
                Visit Live Project
                <ArrowUpRight size={16} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-border bg-beige/50 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
              >
                <GithubMark size={16} />
                Source Code
              </a>
            )}
          </div>
        </div>

        {project.images?.length ? (
          <div className="mt-10">
            <ProjectGallery images={project.images} projectName={project.name} />
          </div>
        ) : project.previewMeta ? (
          <div className="mt-10 border border-border bg-beige p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-warm-grey">
                System Architecture · {project.previewMeta.domain}
              </span>
              <span className="font-display text-xl font-medium text-cobalt">
                {project.previewMeta.metric} {project.previewMeta.metricLabel}
              </span>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.previewMeta.architectureNodes.map((node, i) => (
                <div key={node} className="border border-border bg-ivory p-4">
                  <span className="font-mono text-xs text-cobalt">0{i + 1}</span>
                  <p className="mt-1 font-display text-base font-medium text-charcoal">
                    {node}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Metadata bar */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-y border-border py-7 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-warm-grey">
              Role
            </p>
            <p className="mt-1.5 text-sm font-medium text-charcoal">
              {project.role}
            </p>
          </div>
          <div className="lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-warm-grey">
              Technical Stack
            </p>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-charcoal">
              {project.technologies.join(" · ")}
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-warm-grey">
              Key Result
            </p>
            <p className="mt-1.5 font-display text-base font-medium text-cobalt">
              {project.result}
            </p>
          </div>
        </div>

        {/* 6 Case Study Sections */}
        {project.caseStudy.problem.length > 0 && (
          <CaseStudyBlock
            index="01"
            heading="Problem"
            paragraphs={project.caseStudy.problem}
          />
        )}
        {project.caseStudy.solution.length > 0 && (
          <CaseStudyBlock
            index="02"
            heading="Solution"
            paragraphs={project.caseStudy.solution}
          />
        )}
        {project.caseStudy.role.length > 0 && (
          <CaseStudyBlock
            index="03"
            heading="My Role"
            paragraphs={project.caseStudy.role}
          />
        )}
        {project.caseStudy.architecture.length > 0 && (
          <CaseStudyBlock
            index="04"
            heading="Technical Architecture"
            paragraphs={project.caseStudy.architecture}
          />
        )}
        {project.caseStudy.challenges.length > 0 && (
          <CaseStudyBlock
            index="05"
            heading="Engineering Challenges"
            paragraphs={project.caseStudy.challenges}
          />
        )}
        {project.caseStudy.results.length > 0 && (
          <CaseStudyBlock
            index="06"
            heading="Results"
            paragraphs={project.caseStudy.results}
          />
        )}

        {/* Next Project */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-10">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-warm-grey">
            Next Case Study
          </span>
          <Link
            href={`/work/${next.slug}`}
            className="group inline-flex items-center gap-2 font-display text-2xl font-medium tracking-tight text-charcoal transition-colors hover:text-cobalt sm:text-3xl"
          >
            <span>{next.name}</span>
            <ArrowUpRight
              size={22}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </article>
  );
}
