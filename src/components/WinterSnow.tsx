"use client";

import { useEffect, useRef } from "react";
import { WINTER_THEME_ENABLED } from "@/lib/site";

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  driftPhase: number;
  opacity: number;
}

function createFlake(width: number, height: number, scatterY: boolean): Flake {
  // Subtle two-layer depth: ~65% background, ~35% foreground
  const isForeground = Math.random() < 0.35;
  const r = isForeground
    ? 1.7 + Math.random() * 1.25 // 1.7–2.95px
    : 0.95 + Math.random() * 0.85; // 0.95–1.8px

  const speedY = isForeground
    ? 22 + Math.random() * 18 // px/sec
    : 10 + Math.random() * 12;

  const opacity = isForeground
    ? 0.38 + Math.random() * 0.28 // 0.38–0.66
    : 0.14 + Math.random() * 0.2; // 0.14–0.34

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -4 - Math.random() * 24,
    r,
    speedY,
    driftAmp: isForeground ? 14 + Math.random() * 16 : 8 + Math.random() * 10,
    driftFreq: 0.32 + Math.random() * 0.42,
    driftPhase: Math.random() * Math.PI * 2,
    opacity,
  };
}

function getTargetCount(width: number): number {
  const lowPower =
    typeof navigator !== "undefined" &&
    typeof navigator.hardwareConcurrency === "number" &&
    navigator.hardwareConcurrency <= 4;

  let base = 54; // Desktop default (40–70)
  if (width < 640) {
    base = 20; // Mobile (15–25)
  } else if (width < 1024) {
    base = 34; // Tablet
  }

  return lowPower ? Math.max(12, Math.round(base * 0.7)) : base;
}

/**
 * Lightweight Canvas 2D snowfall overlay scoped to the hero section.
 * Pauses automatically when offscreen, when the tab is hidden, or under reduced motion.
 */
export function WinterSnow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!WINTER_THEME_ENABLED) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let lastTime = performance.now();
    let inView = true;
    let pageVisible = !document.hidden;
    let elapsed = 0;

    function resize() {
      if (!canvas || !ctx) return;
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const target = getTargetCount(width);
      if (flakes.length === 0) {
        flakes = Array.from({ length: target }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < target) {
        while (flakes.length < target) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    }

    function drawFrame(now: number) {
      if (!inView || !pageVisible || !ctx) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY * dt;
        const dx =
          Math.sin(elapsed * f.driftFreq + f.driftPhase) * f.driftAmp * dt;
        f.x += dx;

        // Soft vertical wrap with gentle horizontal re-seeding
        if (f.y - f.r > height) {
          f.y = -4 - Math.random() * 14;
          f.x = Math.random() * width;
        }
        if (f.x < -8) f.x = width + 6;
        if (f.x > width + 8) f.x = -6;

        ctx.fillStyle = `rgba(250, 250, 250, ${f.opacity.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(drawFrame);
    }

    function syncLoop() {
      if (inView && pageVisible && !reducedMotion.matches) {
        if (!rafId) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(drawFrame);
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    resize();
    syncLoop();

    const onResize = () => resize();
    window.addEventListener("resize", onResize, { passive: true });

    const onVisibility = () => {
      pageVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncLoop();
      },
      { threshold: 0.01 }
    );
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    const onMotionChange = () => {
      if (reducedMotion.matches) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        ctx.clearRect(0, 0, width, height);
      } else {
        syncLoop();
      }
    };
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      reducedMotion.removeEventListener("change", onMotionChange);
      observer.disconnect();
    };
  }, []);

  if (!WINTER_THEME_ENABLED) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-0"
    />
  );
}
