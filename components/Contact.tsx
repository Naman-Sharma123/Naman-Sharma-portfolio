import { ArrowUpRight, Mail } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/data/site";
import { GithubMark, LinkedinMark } from "./icons";

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <h2 className="font-display font-medium tracking-[-0.03em] text-[11vw] sm:text-[7vw] lg:text-[5vw] leading-[0.98] max-w-[18ch]">
            Let&apos;s build something.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 sm:mt-6 max-w-[52ch] text-[16px] md:text-[17px] leading-relaxed text-paper/60">
            I&apos;m interested in building useful products, solving
            interesting engineering problems, and working with ambitious
            teams.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-7 sm:mt-8 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${site.email}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-paper text-ink px-6 sm:px-7 py-3.5 sm:py-4 text-[14px] sm:text-[14.5px] font-medium hover:bg-blue hover:text-paper transition-colors"
            >
              <Mail size={16} />
              Email Me
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 sm:px-7 py-3.5 sm:py-4 text-[14px] sm:text-[14.5px] hover:border-blue hover:text-blue transition-colors"
            >
              <LinkedinMark size={16} />
              LinkedIn
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 sm:px-7 py-3.5 sm:py-4 text-[14px] sm:text-[14.5px] hover:border-blue hover:text-blue transition-colors"
            >
              <GithubMark size={16} />
              GitHub
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
