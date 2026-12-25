"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Container from "./Container";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

const studioLeftLinks = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/#experience" },
  { label: "Projects", href: "/#work" },
  { label: "Impact", href: "/#impact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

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

  const useStudioHeader = isHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
        useStudioHeader
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-ivory/95 backdrop-blur-sm"
      )}
    >
      <Container>
        <nav
          aria-label="Primary navigation"
          className="relative flex h-[72px] items-center justify-between gap-6"
        >
          {useStudioHeader ? (
            <>
              {/* Left links */}
              <div className="hidden items-center gap-7 md:flex">
                {studioLeftLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#111317]/75 transition-colors hover:text-[#111317]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Centered dark pill name badge */}
              <Link
                href="/"
                onClick={closeMenu}
                className="rounded-md bg-[#111317] px-3.5 py-1.5 font-display text-[12px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_6px_20px_rgba(17,19,23,0.18)] transition-transform hover:scale-[1.02] md:absolute md:left-1/2 md:-translate-x-1/2"
              >
                {site.name}
              </Link>

              {/* Right actions */}
              <div className="hidden items-center gap-7 md:flex">
                <a
                  href={site.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#111317]/75 transition-colors hover:text-[#111317]"
                >
                  Resume PDF
                  <ArrowUpRight size={13} />
                </a>
                <Link
                  href="/#contact"
                  className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#111317] transition-colors hover:text-cobalt"
                >
                  Get in Touch
                </Link>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/"
                onClick={closeMenu}
                className="flex items-baseline gap-2.5 font-display text-[18px] font-medium tracking-tight text-charcoal"
              >
                <span>{site.name}</span>
                <span className="hidden text-sm font-normal text-warm-grey sm:inline">
                  — {site.role}
                </span>
              </Link>

              <div className="hidden items-center gap-7 md:flex lg:gap-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-[15px] font-normal text-charcoal/80 transition-colors hover:text-cobalt"
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-1.5 bg-cobalt px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-cobalt-hover"
                >
                  Contact
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </>
          )}

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={toggleMenu}
            className="-mr-2 flex min-h-11 min-w-11 items-center justify-center text-charcoal md:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 72px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-ivory md:hidden"
          >
            <Container className="flex h-full flex-col justify-between py-8">
              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between border-b border-border py-4 font-display text-2xl font-normal text-charcoal"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={18} className="text-warm-grey" />
                  </Link>
                ))}
              </div>

              <div className="space-y-3 pt-6">
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 bg-cobalt py-3.5 text-base font-medium text-white"
                >
                  Get in touch
                  <ArrowUpRight size={16} />
                </Link>
                <p className="text-center text-sm text-warm-grey">
                  {site.statusLabel}
                </p>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
