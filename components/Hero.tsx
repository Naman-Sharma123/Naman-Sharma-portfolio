"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MoveDown } from "lucide-react";
import { useEffect, useState } from "react";

import Container from "./Container";
import { staggerContainer, revealUp, fadeIn } from "@/lib/motion";

const lines = [
  "Software",
  "Developer building",
  "full-stack, AI-integrated",
  "web applications.",
];

const quotes = [
  "I believe great code isn't just written. It's crafted.",
  "Through logic, systems thinking, and AI, I turn ideas into products that scale.",
];

export default function Hero() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZoneName: "short",
      }).format(now);

      setTime(formatted);
    };

    updateTime();

    const interval = setInterval(updateTime, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[100dvh] overflow-hidden bg-[#1d1d1d] text-[#f5f3ef] flex flex-col">

      <Container className="relative flex flex-1 flex-col pt-[96px] sm:pt-[105px] md:pt-[115px] pb-4 sm:pb-6">

        {/* Heading */}
        <motion.h1
          variants={staggerContainer(0.08, 0.12)}
          initial="hidden"
          animate="visible"
          className="
            relative z-10
            font-display font-medium
            tracking-[-0.055em]
            text-[11vw]
            xs:text-[10vw]
            sm:text-[7.5vw]
            md:text-[5.7vw]
            lg:text-[5.2vw]
            leading-[0.93]
            max-w-[1050px]
          "
        >
          {lines.map((line, i) => (
            <span
              key={i}
              className="block overflow-hidden pb-[0.08em] -mb-[0.08em]"
            >
              <motion.span variants={revealUp} className="block">
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        {/* Controlled spacer to keep hero elements cohesive */}
        <div className="flex-1 min-h-[1.5rem] max-h-[70px] sm:max-h-[90px]" />

        {/* Lower hero content */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative z-10 mt-4 sm:mt-6 md:mt-0"
        >
          <div className="flex flex-col-reverse md:flex-row md:items-end md:justify-between gap-6 sm:gap-8 md:gap-10">

            {/* Quotes */}
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-14 xl:gap-20 md:max-w-[55%] lg:max-w-[850px]">
              {quotes.map((quote, i) => (
                <motion.p
                  key={i}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.25 }}
                  className="
                    flex
                    gap-3
                    max-w-full
                    sm:max-w-[280px]
                    lg:max-w-[320px]
                    text-[12px]
                    sm:text-[13px]
                    text-white/65
                    leading-[1.45]
                    cursor-default
                  "
                >
                  <span className="text-[#8b7cff] font-medium shrink-0">[</span>
                  <span>{quote}</span>
                </motion.p>
              ))}
            </div>

            {/* Let's Talk */}
            <motion.a
              href="#contact"
              data-cursor-hover
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{
                scale: 1.06,
                x: 5,
                y: -6,
                rotate: -2,
              }}
              transition={{
                delay: 1,
                duration: 0.6,
                type: "spring",
                stiffness: 180,
                damping: 12,
              }}
              className="
                group
                relative
                self-end
                md:self-auto
                w-[120px]
                h-[120px]
                sm:w-[135px]
                sm:h-[135px]
                md:w-[155px]
                md:h-[155px]
                rounded-full
                flex
                items-center
                justify-center
                shrink-0
                cursor-pointer
              "
            >
              <span
                className="
                  absolute
                  inset-0
                  rounded-full
                  border-[1.8px]
                  border-dashed
                  border-white/90
                  transition-transform
                  duration-500
                  group-hover:rotate-12
                "
              />
              <span
                className="
                  absolute
                  inset-[7px]
                  rounded-full
                  bg-[#aaa6d6]
                  transition-all
                  duration-500
                  group-hover:bg-[#bbb6ed]
                  group-hover:scale-[0.94]
                "
              />
              <span
                className="
                  relative
                  z-10
                  flex
                  items-center
                  gap-1.5
                  text-[13px]
                  sm:text-[14px]
                  font-medium
                  text-[#171717]
                "
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </span>
            </motion.a>
          </div>
        </motion.div>
      </Container>

      {/* Bottom bar */}
      <Container className="relative z-10 pb-4 sm:pb-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="
            border-t
            border-white/15
            pt-4.5
            pb-2
            sm:pt-5
            sm:pb-3
            flex
            flex-col
            xs:flex-row
            items-start
            xs:items-center
            justify-between
            gap-4
            xs:gap-6
            text-[10px]
            sm:text-[11px]
            uppercase
            tracking-[0.08em]
            text-white/55
          "
        >
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:grid grid-cols-3 gap-[4px]">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="w-[5px] h-[5px] rounded-full bg-white/30"
                />
              ))}
            </div>

            <span className="font-medium text-white/80 leading-tight text-[10px] sm:text-[11px]">
              BUILDING THROUGH
              <br />
              LOGIC &amp; SYSTEMS.
            </span>
          </div>

          <div className="hidden md:flex flex-col gap-1">
            <span className="text-white/75 font-medium">TIME:</span>
            <span>{time || "--:-- --"}</span>
          </div>

          <a
            href="#about"
            className="flex items-center gap-2 cursor-pointer group self-end xs:self-auto"
          >
            <span className="transition-colors group-hover:text-white">
              Scroll down
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <MoveDown size={13} />
            </motion.span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
