"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";
import { repos } from "@/data/repos";
import { site } from "@/data/site";
import { GithubMark } from "./icons";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function GitHubSection() {
  return (
    <section className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10 md:mb-12">
          <Reveal>
            <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02]">
              Building in Public
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 text-[14px] font-medium border-b border-paper/30 pb-1 hover:border-blue hover:text-blue transition-colors w-fit"
            >
              <GithubMark size={16} />
              github.com/Naman-Sharma123
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>

        <motion.div
          variants={staggerContainer(0.07)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {repos.map((repo) => (
            <motion.a
              key={repo.name}
              variants={revealUp}
              href={repo.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between border border-line rounded-2xl p-5 sm:p-6 hover:border-blue/50 transition-colors duration-500 min-h-[160px]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-[1.2rem] tracking-tight break-all">
                    {repo.name}
                  </h3>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-muted group-hover:text-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </div>
                <p className="mt-3 text-[13.5px] leading-relaxed text-paper/55">
                  {repo.description}
                </p>
              </div>
              <span className="mt-6 text-[12.5px] text-muted">{repo.language}</span>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
