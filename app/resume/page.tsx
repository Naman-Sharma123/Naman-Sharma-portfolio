import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Container from "@/components/Container";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { toolkitGroups } from "@/data/toolkit";

export const metadata: Metadata = {
  title: "Resume | Naman Sharma",
  description: "Resume of Naman Sharma, Full Stack Developer.",
};

export default function ResumePage() {
  const resumeExists = existsSync(path.join(process.cwd(), "public", "Naman's-Resume.pdf"));
  if (!resumeExists) console.error("Resume PDF missing: public/Naman's-Resume.pdf");

  return (
    <Container className="resume-page pb-24 pt-32 sm:pt-40">
      <header className="mb-12 border-b border-line pb-8">
        <p className="section-label">Resume / 2026</p>
        <h1 className="section-title">Naman Sharma</h1>
        <p className="mt-3 text-gold">Full Stack Developer</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-paper/70">
          <span>{site.email}</span>
          <span className="text-muted" aria-hidden="true">·</span>
          <a className="underline" href={site.github}>GitHub</a>
          <span className="text-muted" aria-hidden="true">·</span>
          <a className="underline" href={site.linkedin}>LinkedIn</a>
        </p>
      </header>

      <ResumeSection title="Summary">
        <p>I build production web applications with React, Next.js, Node.js and PostgreSQL. At Acolyte Living, I work directly with clients and have contributed across 8+ projects. My work includes a launch site with 1,000+ registrations on day one and an AMP for Email system capable of 20,000 emails per minute. I graduated in Computer Science in 2026 and am looking for a full-time Software Developer or Full Stack role.</p>
      </ResumeSection>

      <ResumeSection title="Experience">
        {experience.map((job) => (
          <article key={job.company} className="mb-6">
            <h3 className="font-display text-xl">{job.role} · {job.company}</h3>
            <p className="resume-date">{job.period}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </article>
        ))}
      </ResumeSection>

      <ResumeSection title="Projects">
        {projects.map((project) => (
          <article key={project.slug} className="mb-5">
            <h3 className="font-display text-lg">{project.name} · {project.category}</h3>
            <p>{project.description} {project.result}</p>
            {project.technologies.length > 0 && <p className="resume-date">{project.technologies.join(" · ")}</p>}
          </article>
        ))}
      </ResumeSection>

      <ResumeSection title="Technical Skills">
        <div className="space-y-2">
          {toolkitGroups.map((group) => <p key={group.title}><strong className="text-paper">{group.title}: </strong>{group.tools.join(", ")}</p>)}
        </div>
      </ResumeSection>

      <ResumeSection title="Education">
        <p className="font-display text-lg">SRM Institute of Science and Technology</p>
        <p>B.Tech in Computer Science Engineering, 2022 - 2026</p>
      </ResumeSection>

      <ResumeSection title="Certifications">
        <ul className="list-disc space-y-2 pl-5">
          <li>Full Stack Web Development, Udemy</li>
          <li>Database Management System, NPTEL</li>
        </ul>
      </ResumeSection>

      <div className="mt-10">
        {resumeExists ? (
          <a href={site.resumeHref} download="Naman's-Resume.pdf" className="inline-flex min-h-12 items-center bg-gold px-6 font-medium text-ink transition-colors hover:bg-gold-soft focus-visible:outline">Download Resume</a>
        ) : (
          <><button type="button" disabled className="inline-flex min-h-12 items-center bg-line px-6 font-medium text-muted">Download Resume</button><p className="mt-2 text-sm text-muted">Resume PDF is currently unavailable.</p></>
        )}
      </div>
    </Container>
  );
}

function ResumeSection({ title, children }: { title: string; children: ReactNode }) {
  return <section className="grid gap-3 border-b border-line py-7 text-sm leading-relaxed text-paper/75 sm:grid-cols-[190px_1fr] sm:gap-8"><h2 className="font-display text-xl text-paper">{title}</h2><div>{children}</div></section>;
}
