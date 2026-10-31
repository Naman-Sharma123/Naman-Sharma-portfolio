import Container from "./Container";
import Reveal from "./Reveal";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="py-12 sm:py-14 md:py-16 border-t border-line">
      <Container>
        <Reveal>
          <p className="section-label mb-3">05 / Contact</p>
          <h2 className="font-display font-medium tracking-[-0.03em] text-[11vw] sm:text-[7vw] lg:text-[5vw] leading-[0.98] max-w-[18ch]">
            Let&apos;s build something.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-5 sm:mt-6 max-w-[52ch] text-[16px] md:text-[17px] leading-relaxed text-paper/60">
            Open to full-time Software Developer and Full Stack roles.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-7 sm:mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <a className="underline decoration-line-strong underline-offset-4 hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="underline decoration-line-strong underline-offset-4 hover:text-gold" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="underline decoration-line-strong underline-offset-4 hover:text-gold" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

