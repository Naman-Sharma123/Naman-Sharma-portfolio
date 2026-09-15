import Container from "./Container";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="work" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10 md:mb-12">
          <Reveal>
            <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02]">
              Selected Work
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[38ch] text-[15px] text-paper/55 leading-relaxed md:text-right">
              A selection of products and applications I&apos;ve built and
              contributed to.
            </p>
          </Reveal>
        </div>

        <div>
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} reverse={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
