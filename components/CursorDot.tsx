"use client";

import { useEffect, useState } from "react";

export default function CursorDot() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const updateEnabled = () => setEnabled(mq.matches);
    updateEnabled();
    mq.addEventListener("change", updateEnabled);
    return () => mq.removeEventListener("change", updateEnabled);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      setHovering(
        !!target.closest(
          "p, span, h1, h2, h3, h4, h5, h6, a, button, [data-cursor-hover]"
        )
      );
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled]);

  if (!enabled) return null;

  const size = hovering ? 40 : 28;

  return (
    <div
      className="
        pointer-events-none
        fixed
        top-0
        left-0
        z-[999]
        rounded-full
        bg-paper
        mix-blend-difference
      "
      style={{
        width: size,
        height: size,
        transform: `translate(${pos.x - size / 2}px, ${
          pos.y - size / 2
        }px)`,
        opacity: visible ? 1 : 0,
        transition:
          "width 150ms ease, height 150ms ease, transform 150ms ease",
      }}
    />
  );
}
