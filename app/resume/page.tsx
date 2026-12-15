import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Download } from "lucide-react";
import Container from "@/components/Container";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { projects } from "@/data/projects";
import { toolkitGroups } from "@/data/toolkit";

export const metadata: Metadata = {
  title: "Resume | Naman Sharma",
  description: "Resume of Naman Sharma, Software Developer at Acolyte Living.",
};

export default function ResumePage() {
  const resumeExists = existsSync(
<<<<<<< HEAD
    path.join(process.cwd(), "public", "Naman's-Resume.pdf")
=======
    path.join(process.cwd(), "public", site.resumeFile)
>>>>>>> 25817bb (phone view)
  );

  return (
    <div className="bg-ivory pb-16 pt-[96px] text-charcoal sm:pb-20 sm:pt-[112px]">
      <Container className="resume-page">
        <header className="mb-10 border-b border-border pb-8">
          <p className="section-kicker">Resume / 2026</p>
          <h1 className="mt-3 font-display text-4xl font-medium tracking-[-0.03em] text-charcoal sm:text-5xl">
            {site.name}
          </h1>
          <p className="mt-2 font-medium text-cobalt">
            {site.role} · {site.company} ({site.employmentNote})
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-warm-grey">
            <span>{site.email}</span>
            <span aria-hidden="true">·</span>
            <a
              className="text-charcoal underline decoration-border underline-offset-4 hover:text-cobalt"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              className="text-charcoal underline decoration-border underline-offset-4 hover:text-cobalt"
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </p>
        </header>

        <ResumeSection title="Summary">
          <p>{site.description}</p>
        </ResumeSection>

        <ResumeSection title="Experience">
          {experience.map((job) => (
            <article key={`${job.company}-${job.role}`} className="mb-7 last:mb-0">
              <h3 className="font-display text-lg font-medium text-charcoal">
                {job.role} · {job.company}
              </h3>
              <p className="mt-0.5 font-mono text-xs uppercase tracking-wider text-cobalt">
                {job.period}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-charcoal/85">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </ResumeSection>

        <ResumeSection title="Projects">
          {projects.map((project) => (
            <article key={project.slug} className="mb-6 last:mb-0">
              <h3 className="font-display text-lg font-medium text-charcoal">
                {project.name} · {project.category}
              </h3>
              <p className="mt-1 text-charcoal/85">
                {project.description}{" "}
                <span className="font-medium text-cobalt">{project.result}</span>
              </p>
              <p className="mt-1 font-mono text-xs text-warm-grey">
                {project.technologies.join(" · ")}
              </p>
            </article>
          ))}
        </ResumeSection>

        <ResumeSection title="Technical Skills">
          <div className="space-y-2">
            {toolkitGroups.map((group) => (
              <p key={group.title}>
                <strong className="font-medium text-charcoal">
                  {group.title}:{" "}
                </strong>
                <span className="text-charcoal/85">{group.tools.join(", ")}</span>
              </p>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="Education">
          <p className="font-display text-lg font-medium text-charcoal">
            SRM Institute of Science and Technology
          </p>
          <p className="text-charcoal/85">
            B.Tech in Computer Science Engineering, 2022 - 2026
          </p>
        </ResumeSection>

        <ResumeSection title="Certifications">
          <ul className="list-disc space-y-1.5 pl-5 text-charcoal/85">
            <li>Full Stack Web Development, Udemy</li>
            <li>Database Management System, NPTEL</li>
          </ul>
        </ResumeSection>

        <div className="mt-10 print:hidden">
          {resumeExists ? (
            <a
              href={site.resumeHref}
<<<<<<< HEAD
              download="Naman's-Resume.pdf"
=======
              download={site.resumeFile}
>>>>>>> 25817bb (phone view)
              className="inline-flex min-h-12 items-center gap-2 rounded-sm bg-cobalt px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover"
            >
              <Download size={16} />
              Download Resume (PDF)
            </a>
          ) : (
            <>
              <button
                type="button"
                disabled
                className="inline-flex min-h-12 items-center rounded-sm bg-beige px-6 text-sm font-medium text-warm-grey"
              >
                Download Resume
              </button>
              <p className="mt-2 text-sm text-warm-grey">
                Resume PDF is currently unavailable.
              </p>
            </>
          )}
        </div>
      </Container>
    </div>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-3 border-b border-border py-7 text-sm leading-relaxed text-warm-grey sm:grid-cols-[200px_1fr] sm:gap-8">
      <h2 className="font-display text-lg font-medium text-charcoal">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
