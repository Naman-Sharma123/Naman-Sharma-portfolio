import { Mail } from "lucide-react";
import Container from "./Container";
import { site } from "@/data/site";
import { GithubMark, LinkedinMark } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[13px] text-muted">
        <div className="text-center sm:text-left">
          <p className="text-paper/80 font-medium">{site.name}</p>
          <p>{site.role}</p>
        </div>

        <div className="flex items-center gap-1">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2.5 rounded-full hover:bg-paper/10 hover:text-paper transition-colors"
          >
            <GithubMark size={16} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2.5 rounded-full hover:bg-paper/10 hover:text-paper transition-colors"
          >
            <LinkedinMark size={16} />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="p-2.5 rounded-full hover:bg-paper/10 hover:text-paper transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>

        <p>© {new Date().getFullYear()} {site.name}</p>
      </Container>
    </footer>
  );
}
