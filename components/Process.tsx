"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import Reveal from "./Reveal";
import { process } from "@/data/toolkit";
import { revealUp, staggerContainer, viewportOnce } from "@/lib/motion";

export default function Process() {
  return (
    <section className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <h2 className="font-display font-medium tracking-[-0.02em] text-[9vw] sm:text-[6vw] lg:text-[3.4vw] leading-[1.02] mb-8 sm:mb-10 md:mb-12">
            How I Build
          </h2>
        </Reveal>

        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 sm:gap-y-10"
        >
          {process.map((step) => (
            <motion.div key={step.number} variants={revealUp}>
              <span className="text-[13.5px] text-blue">{step.number}</span>
              <h3 className="font-display text-[1.5rem] tracking-tight mt-3">
                {step.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-paper/55 max-w-[36ch]">
                {step.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
