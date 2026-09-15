"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Container from "./Container";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

function useLocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      );
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useLocalTime();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "bg-ink/85 backdrop-blur-md border-b border-line" : "border-b border-transparent"
      )}
    >
      <Container>
        <nav className="flex h-[76px] items-center justify-between">
          <Link
            href="/"
            className="font-display text-[22px] sm:text-[24px] tracking-tight font-medium"
            onClick={() => setOpen(false)}
          >
            Naman Sharma
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] text-paper/70 hover:text-paper transition-colors"
              >
                {link.label}
              </a>
            ))}
            {time && (
              <span className="text-[12px] tabular-nums text-muted hidden lg:inline">
                {time} IST
              </span>
            )}
            <a
              href={site.resumeHref}
              download
              className="group inline-flex items-center gap-1.5 text-[13.5px] border border-line-strong rounded-full px-4 py-2 hover:border-blue hover:text-blue transition-colors"
            >
              Resume
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 -mr-2"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-ink border-b border-line"
          >
            <Container className="flex flex-col justify-between h-[calc(100dvh-76px)] py-10">
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.4 }}
                    className="font-display text-4xl py-3 border-b border-line"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
              <a
                href={site.resumeHref}
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-paper text-ink py-4 text-sm font-medium"
              >
                Download Resume <ArrowUpRight size={16} />
              </a>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
