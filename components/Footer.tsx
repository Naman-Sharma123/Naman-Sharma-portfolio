import { Mail, ArrowUpRight } from "lucide-react";
import Container from "./Container";
import { site } from "@/data/site";
import { GithubMark, LinkedinMark } from "./icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#0b0b0b]">
      <Container className="py-14 sm:py-16 translate-y-5">
        {/* Main footer row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-10">
          {/* Name */}
          <div>
            <p className="text-[18px] sm:text-[20px] font-medium text-paper">
              {site.name}
            </p>

            <p className="mt-1 text-[15px] sm:text-[16px] text-muted">
              {site.role}
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="
                group
                flex h-11 w-11
                items-center justify-center
                rounded-full
                text-muted
                transition-all duration-300
                hover:bg-paper
                hover:text-ink
                hover:-translate-y-1
              "
            >
              <GithubMark
                size={24}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </a>

            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="
                group
                flex h-11 w-11
                items-center justify-center
                rounded-full
                text-muted
                transition-all duration-300
                hover:bg-paper
                hover:text-ink
                hover:-translate-y-1
              "
            >
              <LinkedinMark
                size={24}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </a>

            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="
                group
                flex h-11 w-11
                items-center justify-center
                rounded-full
                text-muted
                transition-all duration-300
                hover:bg-paper
                hover:text-ink
                hover:-translate-y-1
              "
            >
              <Mail
                size={24}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[14px] sm:text-[15px] text-muted">
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </Container>

      {/* White bottom reveal */}
      <div
        className="
          relative
          h-[90px]
          bg-[#f5f3ef]
          rounded-t-[100%]
          scale-x-[1.15]
          translate-y-[38px]
          transition-transform
          duration-500
          hover:translate-y-[25px]
        "
      />
    </footer>
  );
}
