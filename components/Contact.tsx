"use client";

import { motion, useReducedMotion } from "framer-motion";
import Container from "./Container";
import ResumeContactDeck from "./ResumeContactDeck";
import { site } from "@/data/site";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="kb-deck-bg border-t border-[rgba(14,16,17,0.1)] py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#007AFF]">
                06 — Contact
              </p>
              <h2 className="kb-display mt-3 text-[clamp(2.3rem,5vw,4rem)] font-normal leading-[1.04] tracking-[-0.03em] text-[#0E1011]">
                Have something interesting to{" "}
                <span className="font-medium text-[#007AFF]">build?</span>
              </h2>
              <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.6] text-[rgba(14,16,17,0.72)]">
                I&apos;m open to full-stack opportunities, freelance projects,
                and conversations about building useful products.
              </p>

              <a
                href={`mailto:${site.email}`}
                className="mt-6 inline-flex w-fit items-center gap-1.5 text-[15px] font-medium text-[#007AFF] hover:underline"
              >
                <span>Let&apos;s talk →</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="kb-raised-sm rounded-full px-3.5 py-1.5 text-[13px] font-medium text-[#0E1011]">
                {site.role} · {site.company}
              </span>
              <span className="kb-raised-sm rounded-full px-3.5 py-1.5 text-[13px] text-[rgba(14,16,17,0.72)]">
                {site.location}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <ResumeContactDeck />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
