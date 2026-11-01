import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import AboutSectionNav, { AboutMobileNav } from "@/components/AboutSectionNav";
import ProjectCard from "@/components/ProjectCard";
import {
  aboutIntro,
  aboutSections,
  education,
  qualifications,
} from "@/data/about";
import { aboutExperience as experience, aboutExperienceHighlights } from "@/data/about-experience";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "About | Naman Sharma",
  description:
    "Learn about Naman Sharma — background, education, experience, and selected work as a full-stack software developer.",
};

export default function AboutPage() {
  const featuredProjects = projects.slice(0, 2);

  return (
    <div className="pt-[88px] sm:pt-[96px] md:pt-[108px] pb-16 sm:pb-20 md:pb-24">
      <Container>
        <AboutMobileNav sections={aboutSections} />
      </Container>

      <Container className="mt-6 sm:mt-8 lg:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16">
          <div className="hidden lg:block lg:col-span-3">
            <AboutSectionNav sections={aboutSections} />
          </div>

          <div className="lg:col-span-9 space-y-12 sm:space-y-14 md:space-y-16 lg:space-y-20">
            {/* Hero */}
            <header>
              <Reveal>
                <p className="text-[13px] sm:text-[13.5px] text-muted mb-4 sm:mb-6">About Me</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="font-display font-medium tracking-[-0.02em] text-[10vw] xs:text-[9vw] sm:text-[7vw] md:text-[5.5vw] lg:text-[4.2vw] leading-[1.02] max-w-[14ch]">
                  The person behind the code.
                </h1>
              </Reveal>
            </header>

            {/* Story */}
            <section id="story" className="scroll-mt-[120px] sm:scroll-mt-32">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="md:col-span-5 lg:col-span-4">
                  <Reveal>
                    <div className="relative aspect-[3/4] max-w-[280px] sm:max-w-[320px] rounded-2xl overflow-hidden border border-line bg-ink-soft shadow-xl">
                      <Image
                        src="/naman.jpg"
                        alt="Naman Sharma"
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 320px"
                      />
                    </div>
                  </Reveal>
                </div>

                <div className="md:col-span-7 lg:col-span-8">
                  <Reveal>
                    <h2 className="font-display text-[1.65rem] sm:text-[2rem] md:text-[2.4rem] tracking-tight mb-4 sm:mb-6 leading-[1.1]">
                      {aboutIntro.headline}
                    </h2>
                  </Reveal>
                  <div className="space-y-4 sm:space-y-5">
                    {aboutIntro.paragraphs.map((p, i) => (
                      <Reveal key={i} delay={i * 0.06}>
                        <p className="text-[15px] sm:text-[16px] leading-relaxed text-paper/65">{p}</p>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Education */}
            <section
              id="education"
              className="scroll-mt-[120px] sm:scroll-mt-32 border-t border-line pt-16 sm:pt-24 md:pt-28 lg:pt-36"
            >
              <Reveal>
                <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] xs:text-[8vw] sm:text-[5vw] md:text-[4vw] lg:text-[2.8vw] leading-[1.05] mb-10 sm:mb-14 md:mb-16">
                  Education
                </h2>
              </Reveal>
              <div className="space-y-12 sm:space-y-14 md:space-y-16">
                {education.map((entry, i) => (
                  <Reveal key={entry.degree} delay={i * 0.05}>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 md:gap-8">
                      <div className="md:col-span-4">
                        <p className="font-mono text-muted text-xs">{entry.period}</p>
                        {entry.location && (
                          <p className="text-muted text-[12.5px] sm:text-[13px] mt-1">{entry.location}</p>
                        )}
                      </div>
                      <div className="md:col-span-8">
                        <h3 className="font-display text-[1.3rem] sm:text-[1.5rem] tracking-tight leading-tight">
                          {entry.degree}
                        </h3>
                        <p className="text-gold text-[14px] sm:text-[14.5px] mt-1">{entry.institution}</p>
                        {entry.details && (
                          <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-paper/60 mt-3 sm:mt-4 max-w-[58ch]">
                            {entry.details}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Qualifications */}
            <section
              id="qualifications"
              className="scroll-mt-[120px] sm:scroll-mt-32 border-t border-line pt-16 sm:pt-24 md:pt-28 lg:pt-36"
            >
              <Reveal>
                <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] xs:text-[8vw] sm:text-[5vw] md:text-[4vw] lg:text-[2.8vw] leading-[1.05] mb-10 sm:mb-14 md:mb-16">
                  Certifications
                </h2>
              </Reveal>
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-5 sm:gap-8 md:gap-10">
                {qualifications.map((q, i) => (
                  <Reveal key={q.exam} delay={i * 0.06}>
                    <div className="rounded-xl sm:rounded-2xl border border-line p-5 sm:p-6 md:p-8 h-full">
                      <h3 className="font-display text-[1.25rem] sm:text-[1.4rem] tracking-tight mt-2">
                        {q.exam}
                      </h3>
                      <p className="text-gold text-[13.5px] sm:text-[14px] mt-1">{q.board}</p>
                      {q.school && (
                        <p className="text-[13.5px] sm:text-[14px] text-paper/55 mt-2 sm:mt-3 leading-snug">
                          {q.school}
                        </p>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section
              id="experience"
              className="scroll-mt-[120px] sm:scroll-mt-32 border-t border-line pt-16 sm:pt-24 md:pt-28 lg:pt-36"
            >
              <Reveal>
                <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] xs:text-[8vw] sm:text-[5vw] md:text-[4vw] lg:text-[2.8vw] leading-[1.05] mb-10 sm:mb-14 md:mb-16">
                  Experience
                </h2>
              </Reveal>
              <div className="mb-10 grid grid-cols-2 gap-5 border-b border-line pb-8 sm:grid-cols-3 sm:gap-6 md:mb-14 md:gap-8 lg:grid-cols-5">
                {aboutExperienceHighlights.map((highlight) => (
                  <div key={highlight.label}>
                    <p className="font-display text-[7vw] leading-none sm:text-[4vw] lg:text-[2.6vw]">{highlight.value}</p>
                    <p className="mt-2 font-mono text-[11px] leading-snug text-muted sm:text-xs">{highlight.label}</p>
                  </div>
                ))}
              </div>
              <div className="space-y-12 sm:space-y-16 md:space-y-20">
                {experience.map((job, i) => (
                  <Reveal key={job.company} delay={i * 0.05}>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 md:gap-10">
                      <div className="md:col-span-4">
                        <h3 className="font-display text-[1.35rem] sm:text-[1.5rem] tracking-tight">
                          {job.company}
                        </h3>
                        <p className="text-gold text-[14px] sm:text-[14.5px] mt-1">{job.role}</p>
                        <p className="text-muted text-[13px] sm:text-[13.5px] mt-2 sm:mt-3">
                          {job.period}
                          {job.location ? ` · ${job.location}` : ""}
                        </p>
                      </div>
                      <div className="md:col-span-8">
                        <p className="text-[15px] sm:text-[15.5px] leading-relaxed text-paper/60 max-w-[64ch] mb-5 sm:mb-6">
                          {job.summary}
                        </p>
                        <ul className="space-y-3">
                          {job.bullets.map((b, idx) => (
                            <li
                              key={idx}
                              className="flex gap-3 sm:gap-4 text-[14px] sm:text-[14.5px] leading-relaxed text-paper/60"
                            >
                              <span className="text-gold mt-1.5 h-1 w-1 rounded-full bg-gold shrink-0" />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            {/* Work */}
            <section
              id="work"
              className="scroll-mt-[120px] sm:scroll-mt-32 border-t border-line pt-16 sm:pt-24 md:pt-28 lg:pt-36"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
                <Reveal>
                  <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] xs:text-[8vw] sm:text-[5vw] md:text-[4vw] lg:text-[2.8vw] leading-[1.05]">
                    Selected Work
                  </h2>
                </Reveal>
                <Reveal delay={0.08}>
                  <Link
                    href="/work"
                    className="group inline-flex items-center gap-1.5 text-[13.5px] sm:text-[14px] text-paper/70 hover:text-gold transition-colors"
                  >
                    View all projects
                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </Reveal>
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
            <Reveal>
              <div className="border-t border-line pt-12 sm:pt-16 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[14.5px] sm:text-[15px] text-paper/55 max-w-[40ch]">
                  Want to know more? Download my resume or get in touch.
                </p>
                <div className="flex flex-col xs:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/resume"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-line-strong px-5 py-2.5 text-[13px] sm:text-[13.5px] hover:border-gold hover:text-gold transition-colors"
                  >
                    Resume
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-paper text-ink px-5 py-2.5 text-[13px] sm:text-[13.5px] font-medium"
                  >
                    Contact
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </div>
  );
}

