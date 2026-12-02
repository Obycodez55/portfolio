"use client";

import { useRef } from "react";

// A thin accent glow follows the pointer along the card's border
// (after Aceternity's Glowing Effect). Mouse and trackpad only.
export function GlowCard({ children, className = "", radius = 24 }: { children: React.ReactNode; className?: string; radius?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${e.clientX - r.left}px`);
    el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    el.style.setProperty("--ga", "1");
  }

  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => ref.current?.style.setProperty("--ga", "0")}
      className="relative bg-line p-px"
      style={{ borderRadius: radius + 1 }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[var(--ga,0)] transition-opacity duration-200 ease-out"
        style={{
          borderRadius: radius + 1,
          background: "radial-gradient(260px circle at var(--gx, 50%) var(--gy, 0%), var(--accent), transparent 70%)",
        }}
      />
      <div className={`relative bg-surface ${className}`} style={{ borderRadius: radius }}>
        {children}
      </div>
    </div>
  );
}
