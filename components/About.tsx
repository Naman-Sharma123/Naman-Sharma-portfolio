import Link from "next/link";
import Image from "next/image";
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
    <section id="about" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <Reveal>
              <div className="relative group max-w-[280px] sm:max-w-[320px] lg:max-w-none mx-auto lg:mx-0">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-line bg-ink-soft shadow-2xl">
                  <Image
                    src="/naman.jpg"
                    alt="Naman Sharma"
                    fill
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 320px, 380px"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between text-[11px] text-paper/90 bg-ink/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-line">
                    <span className="flex items-center gap-1.5 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Available for work
                    </span>
                    <span className="text-muted text-[10.5px]">Delhi, IN</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-[13px] uppercase tracking-wider text-muted mb-3">About Me</p>
              <h2 className="font-display font-medium tracking-[-0.02em] text-[8vw] sm:text-[5vw] lg:text-[3.2vw] leading-[1.05] max-w-[16ch]">
                I build software from idea to production.
              </h2>
            </Reveal>

            <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-[820px]">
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

            <div className="mt-8 sm:mt-10 md:mt-12 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6 md:gap-10 border-t border-line pt-6 sm:pt-8">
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

            <Reveal delay={0.25} className="mt-7 sm:mt-8 md:mt-9">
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
