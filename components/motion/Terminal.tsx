"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

// Types a command once when it scrolls into view (45ms per character), then
// prints the real output line by line (after Aceternity's Terminal, sound off).
export function Terminal({ command, output, title = "code — bash", compact = false }: { command: string; output: string[]; title?: string; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setTyped(command.length);
      setLines(output.length);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    let n = 0;
    const iv = setInterval(() => {
      n += 1;
      setTyped(n);
      if (n >= command.length) {
        clearInterval(iv);
        let t = 400;
        output.forEach((_, i) => {
          t += output[i - 1]?.startsWith("Installing") ? 900 : 140;
          timers.push(setTimeout(() => setLines(i + 1), t));
        });
      }
    }, 45);
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, [inView, reduce, command, output]);

  const done = lines >= output.length;
  const shown = command.slice(0, typed);
  const [name, ...rest] = shown.split(" ");
  const args = rest.join(" ");

  return (
    <div ref={ref} className="max-w-full min-w-0 overflow-hidden rounded-[14px] border border-line bg-[#0b0d10] text-[#e6e8eb]" aria-label={`Terminal running ${command}`} role="img">
      <div className="flex items-center gap-2 border-b border-[#1f242b] bg-[#12151a] px-4 py-3">
        <span className="size-3 rounded-full bg-[#3a414c]" />
        <span className="size-3 rounded-full bg-[#3a414c]" />
        <span className="size-3 rounded-full bg-[#3a414c]" />
        <span className="flex-1 text-center text-[13px] text-[#9ba3ae]">{title}</span>
      </div>
      <div className={`overflow-x-auto px-4 py-4 font-mono leading-[1.75] sm:px-6 sm:py-5 ${compact ? "min-h-[248px] text-[12px] sm:text-[13px]" : "min-h-[320px] text-[12px] sm:text-[15px]"}`}>
        <div className="whitespace-pre">
          <span className="text-[#7fd1a8]">$ </span>
          <span className="text-[#e9b44c]">{name}</span>
          {args ? <span>{" "}{args.split(/(--\w+)/).map((part, i) => (part.startsWith("--") ? <span key={i} className="text-[#7fb4ff]">{part}</span> : part))}</span> : null}
          {!done ? <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[3px] bg-[#e6e8eb] motion-safe:animate-[blink_1s_steps(1)_infinite]" /> : null}
        </div>
        {output.map((line, i) => (
          <div
            key={i}
            className={`whitespace-pre transition-opacity duration-200 ease-out ${i < lines ? "opacity-100" : "opacity-0"} ${
              line.startsWith("Project created") ? "text-[#7fd1a8]" : line.startsWith("Initialized") || line === "Next steps:" ? "text-[#9ba3ae]" : "text-[#c9ced6]"
            }`}
          >
            {line}
          </div>
        ))}
        {done ? (
          <div className="whitespace-pre">
            <span className="text-[#7fd1a8]">$ </span>
            <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[3px] bg-[#e6e8eb] motion-safe:animate-[blink_1s_steps(1)_infinite]" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
