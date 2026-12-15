import type { Metadata } from "next";
import Container from "@/components/Container";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work | Naman Sharma",
  description:
    "Selected production applications, platforms, and systems built by Naman Sharma.",
};

export default function WorkPage() {
  return (
    <div className="bg-ivory pb-14 pt-[96px] text-charcoal sm:pb-16 sm:pt-[112px]">
      <Container>
        <p className="section-kicker mb-3">Archive / 01—0{projects.length}</p>
        <h1 className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.03em] text-charcoal sm:text-5xl lg:text-6xl">
          Selected Work.{" "}
          <span className="text-cobalt">Real engineering.</span>
        </h1>
        <p className="mt-4 max-w-[54ch] text-[16px] leading-relaxed text-warm-grey">
          Flagship full-stack builds and interactive systems—from e-commerce and
          job aggregation pipelines to algorithm visualization.
        </p>
      </Container>

      <Container className="mt-6 sm:mt-8">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            reverse={i % 2 === 1}
          />
        ))}
      </Container>
    </div>
  );
}
