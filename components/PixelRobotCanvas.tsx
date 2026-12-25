"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

// 4x4 Bayer ordered dithering matrix normalized 0..1 for crisp pixel/stipple shading
const BAYER_4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

export default function PixelRobotCanvas({
  reactSignal = 0,
  onHop,
}: {
  reactSignal?: number;
  onHop?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const hopAtRef = useRef(-10);
  const joyUntilRef = useRef(-10);
  const clockRef = useRef(0);

  useEffect(() => {
    if (reactSignal > 0) {
      hopAtRef.current = clockRef.current;
      joyUntilRef.current = clockRef.current + 0.95;
    }
  }, [reactSignal]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let raf = 0;
    let onScreen = true;
    let ptrX = 0;
    let ptrY = 0;
    let hasPtr = false;
    let eyeTargetX = 0;
    let eyeTargetY = 0;
    let eyeX = 0;
    let eyeY = 0;
    let blinkUntil = -1;
    let nextBlink = 2.4;
    let lastTime = performance.now();

    const COLS = 44;
    const ROWS = 52;
    const PIXEL = 4; // 176 x 208 crisp logical grid scaled by DPR
    const W = COLS * PIXEL;
    const H = ROWS * PIXEL;

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    syncSize();

    const onPointerMove = (e: PointerEvent) => {
      ptrX = e.clientX;
      ptrY = e.clientY;
      hasPtr = true;
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const last = entries[entries.length - 1];
              onScreen = last?.isIntersecting ?? true;
            },
            { rootMargin: "80px" }
          )
        : null;
    if (io) io.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", syncSize);

    const drawPixel = (gx: number, gy: number, color: string, alpha = 1) => {
      if (gx < 0 || gx >= COLS || gy < 0 || gy >= ROWS) return;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(gx * PIXEL, gy * PIXEL, PIXEL - 0.5, PIXEL - 0.5);
    };

    const render = (now: number) => {
      if (disposed) return;
      raf = requestAnimationFrame(render);
      if (!onScreen) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      clockRef.current += dt;
      const t = clockRef.current;

      // Update eye look vector toward pointer
      if (hasPtr) {
        const rect = canvas.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.44;
        const dx = (ptrX - cx) / Math.max(rect.width * 0.9, 140);
        const dy = (ptrY - cy) / Math.max(rect.height * 0.9, 140);
        eyeTargetX = Math.max(-2.2, Math.min(2.2, dx * 2.4));
        eyeTargetY = Math.max(-1.4, Math.min(1.4, dy * 1.6));
      } else if (!shouldReduceMotion) {
        eyeTargetX = Math.sin(t * 0.85) * 0.7;
        eyeTargetY = Math.cos(t * 0.55) * 0.35;
      }

      eyeX += (eyeTargetX - eyeX) * Math.min(1, dt * 10);
      eyeY += (eyeTargetY - eyeY) * Math.min(1, dt * 10);

      if (!shouldReduceMotion && t >= nextBlink) {
        blinkUntil = t + 0.14;
        nextBlink = t + 2.4 + ((Math.sin(t * 17.3) + 1) * 1.5);
      }
      const blinking = t < blinkUntil;
      const joyful = t < joyUntilRef.current;

      // Hop curve
      let hopGridY = 0;
      const hAge = t - hopAtRef.current;
      if (!shouldReduceMotion && hAge >= 0 && hAge < 0.48) {
        const u = hAge / 0.48;
        hopGridY = -Math.round(Math.sin(u * Math.PI) * 3.5);
      }
      const idleBob = shouldReduceMotion ? 0 : Math.round(Math.sin(t * 2.2) * 0.55);
      const offsetY = hopGridY + idleBob;

      ctx.clearRect(0, 0, W, H);

      // Subtle floor pixel shadow
      const shadowScale = 1 - Math.abs(hopGridY) * 0.08;
      for (let gx = 10; gx <= 34; gx++) {
        const d = Math.abs(gx - 22) / (11 * shadowScale);
        if (d <= 1) {
          const bayer = BAYER_4[49 % 4][gx % 4];
          if (1 - d * d > bayer * 0.75) {
            drawPixel(gx, 49, "#315BDB", 0.22 * (1 - d * 0.6));
          }
        }
      }

      // 1. Antenna stem & glowing cobalt pixel tip
      const antTop = 3 + offsetY;
      drawPixel(22, antTop + 2, "#8A96AD", 0.9);
      drawPixel(22, antTop + 3, "#C6D0E3", 0.95);
      drawPixel(22, antTop + 4, "#C6D0E3", 1);
      // Glowing pixel orb
      drawPixel(22, antTop, "#60A5FA", 1);
      drawPixel(21, antTop, "#315BDB", 0.85);
      drawPixel(23, antTop, "#315BDB", 0.85);
      drawPixel(22, antTop - 1, "#315BDB", 0.65);
      drawPixel(22, antTop + 1, "#93C5FD", 1);

      // 2. Rounded Helmet + Side Ears + Visor + Body in ordered-dithered pixel art
      const headCx = 22;
      const headCy = 18 + offsetY;
      const headRx = 12.2;
      const headRy = 10.2;

      const visorCx = 22 + eyeX * 0.25;
      const visorCy = 18.5 + offsetY + eyeY * 0.2;
      const visorRx = 9.2;
      const visorRy = 7.4;

      const bodyCx = 22;
      const bodyCy = 35.5 + offsetY;

      for (let gy = 6; gy < 47; gy++) {
        for (let gx = 4; gx < 40; gx++) {
          const bayer = BAYER_4[gy & 3][gx & 3];

          // Helmet ellipse distance
          const hx = (gx - headCx) / headRx;
          const hy = (gy - headCy) / headRy;
          const hDist = Math.hypot(hx, hy);

          // Side ears
          const earL = Math.hypot((gx - 9.2) / 2.2, (gy - (18 + offsetY)) / 3.4);
          const earR = Math.hypot((gx - 34.8) / 2.2, (gy - (18 + offsetY)) / 3.4);

          // Visor screen
          const vx = (gx - visorCx) / visorRx;
          const vy = (gy - visorCy) / visorRy;
          const vDist = Math.hypot(vx, vy);

          // Body rounded box (with subtle foot arch)
          const bx = Math.abs(gx - bodyCx);
          const by = gy - bodyCy;
          const inBody =
            bx <= 6.2 &&
            by >= -5.5 &&
            by <= 7.5 &&
            !(bx > 5 && Math.abs(by) > 5.5) &&
            !(bx <= 1.2 && by >= 6.4);

          // Stubby arms
          const armL = Math.hypot((gx - 14.3) / 1.9, (gy - (35 + offsetY)) / 3.4);
          const armR = Math.hypot((gx - 29.7) / 1.9, (gy - (35 + offsetY)) / 3.4);

          if (vDist <= 1.0) {
            // Deep dark visor cavity with subtle pixel scan/shading
            const rim = vDist > 0.88;
            if (rim) {
              drawPixel(gx, gy, "#111622", 1);
            } else {
              const shade = (gx - visorCx) * 0.03 + (gy - visorCy) * 0.03;
              const col = shade + bayer * 0.15 > 0.18 ? "#0B0E17" : "#070910";
              drawPixel(gx, gy, col, 1);
            }
          } else if (hDist <= 1.0 || earL <= 1.0 || earR <= 1.0) {
            // Matte cool-white clay helmet with right-to-left studio directional shading + Bayer dither
            const nx = (gx - headCx) / headRx;
            const ny = (gy - headCy) / headRy;
            const light = 0.68 + nx * 0.24 - ny * 0.18;
            const isOutline = hDist > 0.91 && hDist <= 1.0;
            if (isOutline && light < 0.55) {
              drawPixel(gx, gy, "#8F9BB0", 0.95);
            } else if (light > bayer * 0.32 + 0.52) {
              drawPixel(gx, gy, "#EEF2F7", 1);
            } else if (light > bayer * 0.28 + 0.32) {
              drawPixel(gx, gy, "#CFD8E6", 1);
            } else {
              drawPixel(gx, gy, "#9AA6BC", 1);
            }
          } else if (inBody || armL <= 1.0 || armR <= 1.0) {
            const nx = (gx - bodyCx) / 7;
            const ny = (gy - bodyCy) / 7;
            const light = 0.6 + nx * 0.22 - ny * 0.12 - (gy < 33 + offsetY ? 0.12 : 0);
            if (light > bayer * 0.3 + 0.48) {
              drawPixel(gx, gy, "#DCE3EE", 1);
            } else if (light > bayer * 0.28 + 0.28) {
              drawPixel(gx, gy, "#B6C1D4", 1);
            } else {
              drawPixel(gx, gy, "#8894AA", 1);
            }
          }
        }
      }

      // Chest asterisk spark in cobalt pixel art (matching the card logo mark)
      const chestY = 36 + offsetY;
      drawPixel(22, chestY, "#315BDB", 1);
      drawPixel(21, chestY - 1, "#60A5FA", 0.9);
      drawPixel(23, chestY - 1, "#60A5FA", 0.9);
      drawPixel(21, chestY + 1, "#60A5FA", 0.9);
      drawPixel(23, chestY + 1, "#60A5FA", 0.9);

      // 3. Glowing Pixel Eyes on Visor
      const exCenterL = Math.round(18.5 + eyeX);
      const exCenterR = Math.round(25.5 + eyeX);
      const eyCenter = Math.round(18.5 + offsetY + eyeY);

      const drawEye = (cx: number, cy: number) => {
        if (blinking) {
          drawPixel(cx - 1, cy, "#60A5FA", 1);
          drawPixel(cx, cy, "#93C5FD", 1);
          drawPixel(cx + 1, cy, "#60A5FA", 1);
          return;
        }
        if (joyful) {
          // Happy "^ ^" pixel chevron eyes
          drawPixel(cx - 1, cy + 1, "#60A5FA", 1);
          drawPixel(cx, cy, "#DBEAFE", 1);
          drawPixel(cx + 1, cy + 1, "#60A5FA", 1);
          return;
        }
        // Rounded 3x3 glowing pixel eye with bright core
        drawPixel(cx - 1, cy, "#315BDB", 0.9);
        drawPixel(cx + 1, cy, "#315BDB", 0.9);
        drawPixel(cx, cy - 1, "#315BDB", 0.9);
        drawPixel(cx, cy + 1, "#315BDB", 0.9);
        drawPixel(cx, cy, "#DBEAFE", 1);
        drawPixel(cx - 1, cy - 1, "#60A5FA", 0.65);
        drawPixel(cx + 1, cy - 1, "#60A5FA", 0.65);
        drawPixel(cx - 1, cy + 1, "#60A5FA", 0.65);
        drawPixel(cx + 1, cy + 1, "#60A5FA", 0.65);
      };

      drawEye(exCenterL, eyCenter);
      drawEye(exCenterR, eyCenter);

      // Occasional twinkling cobalt accent pixels around the robot (andreysol.in spark feel)
      if (!shouldReduceMotion) {
        const sparks = [
          [7, 11],
          [37, 14],
          [9, 32],
          [35, 38],
        ];
        sparks.forEach(([sx, sy], idx) => {
          const pulse = Math.sin(t * 2.4 + idx * 1.9);
          if (pulse > 0.35) {
            drawPixel(sx, sy + offsetY, "#315BDB", (pulse - 0.35) * 1.3);
          }
        });
      }
    };

    raf = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", syncSize);
    };
  }, [shouldReduceMotion]);

  const handleClick = () => {
    hopAtRef.current = clockRef.current;
    joyUntilRef.current = clockRef.current + 0.95;
    onHop?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Pixel robot mascot — click to hop"
      className="group relative flex cursor-pointer items-center justify-center rounded-full p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt"
    >
      <canvas
        ref={canvasRef}
        className="h-[176px] w-[150px] [image-rendering:pixelated] sm:h-[208px] sm:w-[176px]"
      />
    </button>
  );
}
