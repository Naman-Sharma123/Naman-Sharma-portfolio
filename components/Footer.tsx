import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import Container from "./Container";
import { site } from "@/data/site";
import { GithubMark, LinkedinMark } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-ivory text-charcoal">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-medium tracking-tight text-charcoal">
              {site.name}
            </p>
            <p className="mt-1 text-sm text-warm-grey">
              {site.role} at {site.company} · {site.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-charcoal/80">
            <Link href="/#work" className="transition-colors hover:text-cobalt">
              Work
            </Link>
            <Link href="/#impact" className="transition-colors hover:text-cobalt">
              Impact
            </Link>
            <Link href="/#experience" className="transition-colors hover:text-cobalt">
              Experience
            </Link>
            <Link href="/about" className="transition-colors hover:text-cobalt">
              About
            </Link>
            <Link href="/resume" className="transition-colors hover:text-cobalt">
              Resume
            </Link>
          </div>

          <div className="flex items-center gap-4 text-charcoal">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-cobalt"
            >
              <GithubMark size={19} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-cobalt"
            >
              <LinkedinMark size={19} />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label="Email"
              className="transition-colors hover:text-cobalt"
            >
              <Mail size={19} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border pt-6 text-sm text-warm-grey sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}</p>
          <a
            href="#main-content"
            className="inline-flex items-center gap-1 text-charcoal/80 transition-colors hover:text-cobalt"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>
      </Container>
    </footer>
  );
}
