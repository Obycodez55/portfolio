"use client";

import { useRef, useState } from "react";
import type { Project } from "@/content/projects";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// A portrait demo video beside its moments, the way Stakeout links a moment
// to its second of a stream. Nothing downloads until someone presses play.
export function DemoVideo({ src, poster, label, moments }: NonNullable<Project["demo"]>) {
  const ref = useRef<HTMLVideoElement>(null);
  const [time, setTime] = useState(-1);
  const current = moments.findLastIndex((m) => time >= m.at);

  function jump(at: number) {
    const video = ref.current;
    if (!video) return;
    video.currentTime = at;
    setTime(at);
    void video.play().catch(() => {});
    // On phones the list sits under the video, which may be off screen.
    video.scrollIntoView({ block: "nearest" });
  }

  return (
    <div className="mx-auto grid w-full max-w-[820px] items-start gap-6 md:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        aria-label={label}
        controls
        playsInline
        preload="none"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        className="aspect-[4/5] w-full scroll-mt-4 rounded-3xl border border-line bg-[#0a0a0a]"
      />
      <ol aria-label="Moments in the video" className="flex list-none flex-col gap-1 p-0">
        {moments.map((m, i) => (
          <li key={m.at}>
            <button
              type="button"
              onClick={() => jump(m.at)}
              aria-current={i === current ? "true" : undefined}
              className={`press grid min-h-11 w-full grid-cols-[44px_minmax(0,1fr)] items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-[15px] transition-colors ${
                i === current ? "border-accent bg-accent-soft" : "border-transparent hover:border-line-strong"
              }`}
            >
              <span className="font-mono text-sm text-accent tabular-nums">{clock(m.at)}</span>
              <span>{m.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
