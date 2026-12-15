"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import Container from "./Container";
import MagneticButton from "./MagneticButton";
import { GithubMark, LinkedinMark } from "./icons";
import { site } from "@/data/site";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="bg-ivory py-14 text-charcoal sm:py-20 lg:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <p className="text-sm font-medium text-cobalt">06 — Contact</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-normal leading-[1.03] tracking-[-0.03em] text-charcoal">
              Have something interesting to{" "}
              <span className="font-medium text-cobalt">build?</span>
            </h2>
            <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-charcoal/85">
              I&apos;m always interested in solving meaningful engineering
              problems and building products that make a difference.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end"
          >
            <MagneticButton>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-12 items-center gap-2 bg-cobalt px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-cobalt-hover"
              >
                <Mail size={16} />
                Get in Touch
                <ArrowUpRight size={15} />
              </a>
            </MagneticButton>

            <a
              href={site.resumeHref}
<<<<<<< HEAD
              download="Naman's-Resume.pdf"
=======
              download={site.resumeFile}
>>>>>>> 25817bb (phone view)
              className="inline-flex min-h-12 items-center gap-2 border border-charcoal/25 px-5 py-3 text-[15px] font-medium text-charcoal transition-colors hover:border-cobalt hover:text-cobalt"
            >
              <Download size={15} />
              Download Resume
            </a>
          </motion.div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-border pt-8 sm:mt-12 sm:grid-cols-3 sm:gap-8">
          <div>
            <p className="text-sm text-warm-grey">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1.5 inline-flex items-center gap-1.5 break-all font-display text-base font-medium text-charcoal underline decoration-border underline-offset-4 transition-colors hover:text-cobalt hover:decoration-cobalt sm:break-normal sm:text-lg"
            >
              {site.email}
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <p className="text-sm text-warm-grey">GitHub</p>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-2 font-display text-lg font-medium text-charcoal transition-colors hover:text-cobalt"
            >
              <GithubMark size={17} />
              Naman-Sharma123
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <p className="text-sm text-warm-grey">LinkedIn</p>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-2 font-display text-lg font-medium text-charcoal transition-colors hover:text-cobalt"
            >
              <LinkedinMark size={17} />
              Naman Sharma
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
