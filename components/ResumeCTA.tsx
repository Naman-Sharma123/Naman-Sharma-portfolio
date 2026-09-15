import { ArrowUpRight } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function ResumeCTA() {
  return (
    <section className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 border border-line rounded-3xl p-8 sm:p-10 md:p-12">
          <Reveal>
            <h2 className="font-display font-medium tracking-[-0.02em] text-[7vw] sm:text-[4vw] lg:text-[2.6vw] leading-[1.1]">
              Want the full story?
              <br />
              <span className="text-paper/50">View my resume.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href={site.resumeHref}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-paper text-ink px-7 py-4 text-[14.5px] font-medium hover:bg-blue hover:text-paper transition-colors whitespace-nowrap"
            >
              Download Resume
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
