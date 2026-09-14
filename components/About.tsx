import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/data/site";

const quickFacts = [
  { label: "Based in", value: site.location },
  { label: "Focus", value: "Full-stack & AI" },
  { label: "Currently", value: "Building at Acolyte Living" },
];

export default function About() {
  return (
    <section id="about" className="pt-16 pb-24 md:pt-20 md:pb-32 border-t border-line">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6">
          <div className="lg:col-span-3">
            <Reveal>
              <p className="text-[13.5px] text-muted">About Me</p>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.6vw] leading-[1.05] max-w-[16ch]">
                I build software from idea to production.
              </h2>
            </Reveal>

            <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-[820px]">
              <Reveal delay={0.05}>
                <p className="text-[16px] leading-relaxed text-paper/65">
                  I&apos;m a Software Developer focused on full-stack web
                  development and AI-integrated applications. I work across
                  frontend interfaces, backend APIs, databases, content
                  systems, and production deployments.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="text-[16px] leading-relaxed text-paper/65">
                  I&apos;ve worked on multiple production applications and
                  client-facing platforms, taking ownership of features from
                  development through deployment and ongoing improvement.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 sm:mt-14 md:mt-16 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-12 border-t border-line pt-8 sm:pt-10 md:pt-12">
              {quickFacts.map((fact, i) => (
                <Reveal key={fact.label} delay={0.1 + i * 0.05}>
                  <div>
                    <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-muted">
                      {fact.label}
                    </p>
                    <p className="font-display text-[1rem] sm:text-[1.1rem] mt-1.5 sm:mt-2 tracking-tight leading-snug">
                      {fact.value}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-10 sm:mt-12 md:mt-14">
              <Link
                href="/about"
                className="group inline-flex items-start sm:items-center gap-2 text-[14px] sm:text-[15px] text-paper/80 hover:text-blue transition-colors max-w-full"
              >
                <span>
                  <span className="sm:hidden">Read my full story</span>
                  <span className="hidden sm:inline">
                    Read my full story — education, experience &amp; more
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 mt-0.5 sm:mt-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
