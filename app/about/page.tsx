import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import AboutSectionNav, { AboutMobileNav } from "@/components/AboutSectionNav";
import ProjectCard from "@/components/ProjectCard";
import EmphasizeMetrics from "@/components/EmphasizeMetrics";
import {
  aboutIntro,
  aboutSections,
  education,
  qualifications,
} from "@/data/about";
import {
  aboutExperience as experience,
  aboutExperienceHighlights,
} from "@/data/about-experience";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About | Naman Sharma",
  description:
    "Background, education, experience, and selected work of Naman Sharma, Software Developer at Acolyte Living.",
};

export default function AboutPage() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="bg-ivory pb-16 pt-[88px] text-charcoal sm:pt-[104px]">
      <Container>
        <AboutMobileNav sections={aboutSections} />
      </Container>

      <Container className="mt-6 lg:mt-4">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="hidden lg:col-span-3 lg:block">
            <AboutSectionNav sections={aboutSections} />
          </div>

          <div className="space-y-12 lg:col-span-9 lg:space-y-16">
            <header className="border-b border-border pb-10">
              <p className="section-kicker mb-4">About Me</p>
              <h1 className="max-w-[16ch] font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-6xl">
                The engineer behind the{" "}
                <span className="text-cobalt">code.</span>
              </h1>
            </header>

            {/* Story */}
            <section id="story" className="scroll-mt-32">
              <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-10">
                <div className="md:col-span-5 lg:col-span-4">
                  <div className="relative aspect-[3/4] max-w-[300px] overflow-hidden rounded-sm border border-border bg-beige">
                    <Image
                      src="/naman.jpg"
                      alt="Naman Sharma"
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 320px"
                    />
                  </div>
                </div>

                <div className="md:col-span-7 lg:col-span-8">
                  <h2 className="mb-5 font-display text-2xl font-medium leading-[1.12] tracking-tight text-charcoal sm:text-3xl">
                    {aboutIntro.headline}
                  </h2>
                  <div className="space-y-4">
                    {aboutIntro.paragraphs.map((p, i) => (
                      <p
                        key={i}
                        className="text-[15.5px] leading-relaxed text-warm-grey"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section
              id="education"
              className="scroll-mt-32 border-t border-border pt-14"
            >
              <h2 className="mb-10 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal">
                Education
              </h2>
              <div className="space-y-8">
                {education.map((entry) => (
                  <div
                    key={entry.degree}
                    className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-span-4">
                      <p className="font-mono text-xs uppercase tracking-wider text-cobalt">
                        {entry.period}
                      </p>
                      {entry.location && (
                        <p className="mt-1 text-xs text-warm-grey">
                          {entry.location}
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-8">
                      <h3 className="font-display text-xl font-medium text-charcoal">
                        {entry.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-warm-grey">
                        {entry.institution}
                      </p>
                      {entry.details && (
                        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-warm-grey">
                          {entry.details}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section
              id="qualifications"
              className="scroll-mt-32 border-t border-border pt-14"
            >
              <h2 className="mb-10 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal">
                Certifications
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {qualifications.map((q) => (
                  <div
                    key={q.exam}
                    className="border border-border bg-beige/45 p-6"
                  >
                    <h3 className="font-display text-lg font-medium text-charcoal">
                      {q.exam}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-cobalt">
                      {q.board}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section
              id="experience"
              className="scroll-mt-32 border-t border-border pt-14"
            >
              <h2 className="mb-10 font-display text-3xl font-medium tracking-[-0.02em] text-charcoal">
                Experience
              </h2>

              <div className="mb-12 grid grid-cols-2 gap-6 border-y border-border py-8 sm:grid-cols-3 lg:grid-cols-5">
                {aboutExperienceHighlights.map((highlight) => (
                  <div key={highlight.label}>
                    <p className="font-display text-3xl font-medium text-charcoal">
                      {highlight.value}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider text-warm-grey">
                      {highlight.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-border">
                {experience.map((job) => (
                  <div
                    key={`${job.company}-${job.role}`}
                    className="grid grid-cols-1 gap-6 py-8 first:pt-0 md:grid-cols-12 md:gap-10"
                  >
                    <div className="md:col-span-4">
                      <h3 className="font-display text-xl font-medium text-charcoal">
                        {job.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cobalt">
                        {job.role}
                      </p>
                      <p className="mt-2 font-mono text-xs text-warm-grey">
                        {job.period}
                      </p>
                    </div>
                    <div className="md:col-span-8">
                      <p className="mb-4 max-w-[64ch] text-[15px] leading-relaxed text-charcoal">
                        {job.summary}
                      </p>
                      <ul className="space-y-2.5 text-sm leading-relaxed text-warm-grey">
                        {job.bullets.map((b, idx) => (
                          <li key={idx} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-cobalt" />
                            <span>
                              <EmphasizeMetrics text={b} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Work */}
            <section
              id="work"
              className="scroll-mt-32 border-t border-border pt-14"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-charcoal">
                  Selected Work
                </h2>
                <Link
                  href="/work"
                  className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-charcoal underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt"
                >
                  View all projects
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              <div>
                {featuredProjects.map((project, i) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    reverse={i % 2 === 1}
                  />
                ))}
              </div>
            </section>

            {/* Footer CTA */}
            <div className="flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[42ch] text-sm text-warm-grey">
                Want to know more? View my resume or start a conversation.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border px-5 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  Resume
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 rounded-sm bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-hover"
                >
                  Contact
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
