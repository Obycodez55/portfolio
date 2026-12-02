"use client";

import { useEffect, useRef } from "react";

// Hero background (after Aceternity's Dotted Glow Background): a grid of dots
// that pulse slowly, plus an accent light that follows the pointer.
// The loop pauses when the hero is off screen and never runs with reduced motion.
const GAP = 32;

export function DotField() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    let w = 0;
    let h = 0;
    let dots: { x: number; y: number; speed: number; phase: number }[] = [];
    let color = "#9ba3ae";
    let raf = 0;
    let visible = true;

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim() || color;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          dots.push({ x, y, speed: 0.4 + Math.random() * 0.9, phase: Math.random() * Math.PI * 2 });
        }
      }
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      const still = reduce.matches;
      for (const d of dots) {
        ctx.globalAlpha = still ? 0.3 : 0.14 + 0.36 * (0.5 + 0.5 * Math.sin((t / 1000) * d.speed + d.phase));
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (t: number) => {
      draw(t);
      if (visible && !reduce.matches) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(loop);
    };

    readColor();
    resize();
    start();

    const ro = new ResizeObserver(() => {
      resize();
      start();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const themeWatch = new MutationObserver(() => {
      readColor();
      start();
    });
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    reduce.addEventListener("change", start);

    // Pointer light: CSS variables only, so moving the mouse never re-renders React.
    const host = el.parentElement;
    const move = (e: PointerEvent) => {
      if (!fine.matches || reduce.matches) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
      el.style.setProperty("--ml", "1");
    };
    const leave = () => el.style.setProperty("--ml", "0");
    host?.addEventListener("pointermove", move);
    host?.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeWatch.disconnect();
      reduce.removeEventListener("change", start);
      host?.removeEventListener("pointermove", move);
      host?.removeEventListener("pointerleave", leave);
    };
  }, []);

  const fade = "radial-gradient(ellipse 75% 95% at 72% 45%, #000 25%, transparent 78%)";
  const light = "radial-gradient(220px circle at var(--mx, 72%) var(--my, 40%), #000, transparent 72%)";

  return (
    <div ref={wrap} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvas} className="absolute inset-0 size-full" style={{ maskImage: fade, WebkitMaskImage: fade }} />
      <div
        className="absolute inset-0 opacity-[var(--ml,0)] transition-opacity duration-300 ease-out"
        style={{
          backgroundImage: "radial-gradient(circle at 16px 16px, var(--accent) 0 1.8px, transparent 2.5px)",
          backgroundSize: `${GAP}px ${GAP}px`,
          maskImage: light,
          WebkitMaskImage: light,
        }}
      />
      <div
        className="absolute inset-0 opacity-[var(--ml,0)] transition-opacity duration-300 ease-out"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 72%) var(--my, 40%), color-mix(in srgb, var(--accent) 10%, transparent), transparent 70%)",
        }}
      />
    </div>
  );
}
