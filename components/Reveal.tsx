"use client";

import { motion } from "framer-motion";
import { revealUp, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "span";
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={cn(className)}
      variants={revealUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </Comp>
  );
}

