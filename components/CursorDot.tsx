"use client";

import { useEffect, useState } from "react";

export default function CursorDot() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoveringInteractive, setHoveringInteractive] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mqPointer = window.matchMedia("(pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(mqPointer.matches && !mqMotion.matches);
    update();
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelHost = target.closest("[data-cursor-label]") as HTMLElement | null;
      const label = labelHost?.getAttribute("data-cursor-label") ?? null;
      setCursorLabel(label);

      setHoveringInteractive(
        Boolean(target.closest("a, button, [role='button'], [data-cursor-hover]"))
      );
    };

    const leave = () => setVisible(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    document.addEventListener("mouseleave", leave);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  if (cursorLabel) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[999] bg-cobalt px-3 py-1.5 text-xs font-medium text-white shadow-sm"
        style={{
          transform: `translate3d(${pos.x + 14}px, ${pos.y + 14}px, 0)`,
          opacity: visible ? 1 : 0,
          transition: "transform 80ms ease-out, opacity 150ms ease",
        }}
      >
        {cursorLabel}
      </div>
    );
  }

  const size = hoveringInteractive ? 24 : 8;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[999] rounded-full border border-cobalt/60 bg-cobalt/20"
      style={{
        width: size,
        height: size,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        opacity: visible ? 1 : 0,
        transition:
          "width 180ms cubic-bezier(0.16, 1, 0.3, 1), height 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 80ms ease-out, opacity 150ms ease",
      }}
    />
  );
}
