"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import Reveal from "./Reveal";
import { whatIBuild } from "@/data/toolkit";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Expertise() {
  return (
    <section className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02] mb-8 sm:mb-10 md:mb-12">
            What I Build
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {whatIBuild.map((cat) => (
            <motion.div
              key={cat.number}
              variants={revealUp}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 sm:py-7 border-t border-line last:border-b items-baseline"
            >
              <span className="md:col-span-1 text-[13.5px] text-muted">
                {cat.number}
              </span>
              <h3 className="md:col-span-4 font-display text-[7vw] sm:text-[4vw] md:text-[2.4vw] leading-[1.05] tracking-tight group-hover:text-blue transition-colors duration-500">
                {cat.title}
              </h3>
              <div className="md:col-span-7 flex flex-wrap gap-x-3 gap-y-2 md:justify-end">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="text-[13.5px] text-paper/55 border border-line rounded-full px-3.5 py-1.5"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
