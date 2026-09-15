import type { Metadata } from "next";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work | Naman Sharma",
  description:
    "Selected production applications and platforms built by Naman Sharma.",
};

export default function WorkPage() {
  return (
    <div className="pt-[105px] sm:pt-[115px] pb-16 sm:pb-20">
      <Container>
        <h1 className="font-display font-medium tracking-[-0.02em] text-[11vw] sm:text-[7vw] lg:text-[4vw] leading-[1.02] mb-4">
          Selected Work
        </h1>
        <p className="max-w-[52ch] text-[16px] text-paper/55 leading-relaxed">
          A selection of products and applications I&apos;ve built and
          contributed to, from a solo-built e-commerce launch to ongoing
          production platform work.
        </p>
      </Container>

      <Container className="mt-10 sm:mt-12">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} reverse={i % 2 === 1} />
        ))}
      </Container>
    </div>
  );
}
