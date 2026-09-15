"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import Reveal from "./Reveal";
import { toolkitGroups } from "@/data/toolkit";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Skills() {
  return (
    <section id="skills" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02] mb-8 sm:mb-10 md:mb-12">
            My Toolkit
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-xl sm:rounded-2xl overflow-hidden"
        >
          {toolkitGroups.map((group) => (
            <motion.div
              key={group.title}
              variants={revealUp}
              className="bg-ink p-5 sm:p-6 md:p-7 hover:bg-ink-soft transition-colors duration-500"
            >
              <p className="text-[12.5px] sm:text-[13px] text-muted mb-4 sm:mb-6">{group.title}</p>
              <ul className="space-y-2 sm:space-y-3">
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className="font-display text-[1.1rem] sm:text-[1.25rem] tracking-tight text-paper/85"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
