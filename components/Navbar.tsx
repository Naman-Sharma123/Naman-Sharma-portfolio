"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";

const centerLinks = navLinks.filter((l) => l.href !== "/resume");

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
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

  const isLinkActive = (href: string) => {
    if (href === "/about") return pathname === "/about";
    if (href === "/resume") return pathname === "/resume";
    if (href === "/#work") return pathname.startsWith("/work");
    return false;
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-50 px-3 sm:top-4 sm:px-6">
      <div className="mx-auto max-w-[1180px]">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex h-[54px] items-center justify-between gap-4 rounded-full border pl-5 pr-2.5 transition-all duration-300 sm:h-[58px] sm:pl-6 sm:pr-2",
            scrolled
              ? "border-white/15 bg-[#121317]/88 shadow-[0_18px_46px_rgba(8,10,16,0.34)] backdrop-blur-xl"
              : "border-white/12 bg-[#16171B]/78 shadow-[0_12px_34px_rgba(8,10,16,0.24)] backdrop-blur-xl"
          )}
        >
          {/* Left: Custom transparent naman. logo */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label={`${site.name} — Home`}
            className="flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
          >
            <Image
              src="/naman-logo.webp"
              alt="naman."
              width={118}
              height={21}
              priority
              className="h-[18px] w-auto object-contain sm:h-[20px]"
            />
          </Link>

          {/* Center: Clean horizontal section & page links */}
          <div className="hidden items-center gap-5 md:flex lg:gap-7">
            {centerLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "whitespace-nowrap text-[13.5px] font-medium tracking-[-0.01em] transition-colors",
                    active
                      ? "text-white"
                      : "text-white/75 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right: Resume link + White pill CTA */}
          <div className="hidden shrink-0 items-center gap-4 md:flex lg:gap-5">
            <Link
              href="/resume"
              className={cn(
                "whitespace-nowrap text-[13.5px] font-medium tracking-[-0.01em] transition-colors",
                pathname === "/resume"
                  ? "text-white"
                  : "text-white/75 hover:text-white"
              )}
            >
              Resume
            </Link>

            <Link
              href="/#contact"
              className="inline-flex h-[40px] items-center justify-center rounded-full bg-white px-5 text-[13.5px] font-semibold tracking-[-0.01em] text-[#111317] shadow-[0_2px_10px_rgba(0,0,0,0.14)] transition-all hover:scale-[1.02] hover:bg-[#F2F3F7]"
            >
              Get in touch
            </Link>
          </div>

          {/* Mobile actions inside pill */}
          <div className="flex items-center gap-1.5 md:hidden">
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="inline-flex h-[36px] items-center justify-center rounded-full bg-white px-3.5 text-[12.5px] font-semibold text-[#111317] transition-colors hover:bg-[#F2F3F7]"
            >
              Contact
            </Link>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={toggleMenu}
              className="flex h-10 w-10 items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        {/* Mobile Floating Dropdown Card */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-auto mt-2.5 overflow-hidden rounded-[26px] border border-white/12 bg-[#141519]/94 p-5 text-white shadow-[0_22px_54px_rgba(8,10,16,0.42)] backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between border-b border-white/10 py-3.5 font-display text-[19px] font-medium text-white/90 transition-colors last:border-b-0 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={17} className="text-white/45" />
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={site.resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/6 py-2.5 text-[13.5px] font-medium text-white/90 transition-colors hover:bg-white/12"
                >
                  Download Resume PDF
                  <ArrowUpRight size={14} />
                </a>
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-[14px] font-semibold text-[#111317] transition-colors hover:bg-[#F2F3F7]"
                >
                  Get in touch
                  <ArrowUpRight size={15} />
                </Link>
                <p className="pt-1 text-center font-mono text-[11px] uppercase tracking-[0.1em] text-white/45">
                  {site.statusLabel}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
