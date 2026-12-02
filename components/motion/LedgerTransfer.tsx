"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

// A ₦5,000 transfer moves sender's app → API → ledger (450ms per hop), the three
// journal rows land 150ms apart, and the total line draws in last. Plays once
// when it scrolls into view; Replay runs it again.
const STEPS: [number, number][] = [[0, 60], [1, 360], [2, 860], [3, 1260], [4, 1760], [5, 1910], [6, 2060], [7, 2360]];
const ROWS = [
  { account: "Sender’s wallet", debit: "₦5,010", credit: "" },
  { account: "Recipient’s wallet", debit: "", credit: "₦5,000" },
  { account: "Fee income", debit: "", credit: "₦10" },
];
const NODES = [
  { x: 0, label: "Sender’s app", sub: "Expo, React Native", on: (s: number) => s >= 0 && s <= 1 },
  { x: 240, label: "API", sub: "NestJS", on: (s: number) => s >= 2 && s <= 3 },
  { x: 480, label: "Ledger", sub: "PostgreSQL", on: (s: number) => s >= 4 },
];
const EASE = "cubic-bezier(0.23,1,0.32,1)";

export function LedgerTransfer() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setStep(7);
      return;
    }
    setStep(-1);
    const timers = STEPS.map(([s, ms]) => setTimeout(() => setStep(s), ms));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce, run]);

  // Phones get the same diagram running top to bottom instead of left to right.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const hop = step >= 3 ? 2 : step >= 1 ? 1 : 0;
  const token = narrow ? `translate(186px, ${16 + hop * 140}px)` : `translate(${18 + hop * 240}px, 46px)`;
  const fresh = step < 0;

  return (
    <div ref={ref} className="flex flex-col gap-6">
      <div className="grid items-center gap-6 rounded-3xl border border-line bg-surface p-5 sm:p-8 xl:grid-cols-[600px_minmax(0,1fr)]">
        <div className="max-w-full overflow-x-auto">
          <div
            className={`relative ${narrow ? "mx-auto h-[344px] w-[330px]" : "h-[220px] w-[600px]"}`}
            role="img"
            aria-label="A ₦5,000 transfer moves from the sender’s app to the API, where KYC, fraud and idempotency checks pass, and into the ledger."
          >
            {narrow ? (
              <>
                <span aria-hidden="true" className="absolute top-16 left-[84px] h-[76px] w-0.5 bg-line-strong" />
                <span aria-hidden="true" className="absolute top-[204px] left-[84px] h-[76px] w-0.5 bg-line-strong" />
              </>
            ) : (
              <>
                <span aria-hidden="true" className="absolute top-[131px] left-[120px] h-0.5 w-[120px] bg-line-strong" />
                <span aria-hidden="true" className="absolute top-[131px] left-[360px] h-0.5 w-[120px] bg-line-strong" />
              </>
            )}
            {NODES.map((n, i) => {
              const on = n.on(step);
              return (
                <div
                  key={n.label}
                  aria-hidden="true"
                  className="absolute flex h-16 flex-col items-center justify-center rounded-xl border transition-colors duration-200 ease-out"
                  style={{
                    left: narrow ? 0 : n.x,
                    top: narrow ? i * 140 : 100,
                    width: narrow ? 170 : 120,
                    borderColor: on ? "var(--accent)" : "var(--line-strong)",
                    background: on ? "color-mix(in srgb, var(--accent) 14%, var(--surface))" : "var(--surface)",
                  }}
                >
                  <span className="text-[15px] font-semibold">{n.label}</span>
                  <span className="text-xs text-muted">{n.sub}</span>
                </div>
              );
            })}
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 flex h-8 w-[84px] items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-ink tabular-nums"
              style={{
                transform: token,
                opacity: step >= 0 && step < 4 ? 1 : 0,
                transition: step <= 0 ? "opacity 200ms ease-out" : "transform 450ms cubic-bezier(0.77,0,0.175,1), opacity 200ms ease-out",
              }}
            >
              ₦5,000
            </span>
            <span
              aria-hidden="true"
              className={`absolute text-[13px] text-ink-2 ${narrow ? "top-[196px] left-[186px] w-[140px] text-left text-xs" : "top-[178px] left-[150px] w-[300px] text-center"}`}
              style={{ opacity: step >= 2 ? 1 : 0, transition: fresh ? "none" : "opacity 300ms ease-out" }}
            >
              KYC, fraud and idempotency checks pass
            </span>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-2.5 rounded-[18px] border border-line bg-bg px-4 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-semibold">Journal entry</span>
            <span className="text-[13px] text-muted">transfer with a ₦10 fee</span>
          </div>
          <table className="w-full border-collapse text-[15px] tabular-nums">
            <thead>
              <tr className="text-[13px] text-muted">
                <th className="py-1.5 text-left font-medium">Account</th>
                <th className="py-1.5 text-right font-medium">Debit</th>
                <th className="py-1.5 text-right font-medium">Credit</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r, i) => {
                const shown = step >= 4 + i;
                return (
                  <tr
                    key={r.account}
                    className="border-t border-line"
                    style={{
                      opacity: shown ? 1 : 0,
                      transform: `translateY(${shown || reduce ? 0 : 6}px)`,
                      transition: fresh ? "none" : `opacity 300ms ${EASE}, transform 300ms ${EASE}`,
                    }}
                  >
                    <td className="py-2.5">{r.account}</td>
                    <td className={`py-2.5 text-right ${r.debit ? "" : "text-muted"}`}>{r.debit || "–"}</td>
                    <td className={`py-2.5 text-right ${r.credit ? "" : "text-muted"}`}>{r.credit || "–"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <div
            aria-hidden="true"
            className="h-0.5 origin-left bg-accent"
            style={{ transform: `scaleX(${step >= 7 ? 1 : 0})`, transition: fresh || reduce ? "none" : `transform 400ms ${EASE}` }}
          />
          <div className="grid grid-cols-[1fr_auto_auto] gap-6 font-semibold tabular-nums" style={{ opacity: step >= 7 ? 1 : 0, transition: fresh ? "none" : "opacity 300ms ease-out" }}>
            <span>Total</span>
            <span>₦5,010</span>
            <span>₦5,010</span>
          </div>
          <span
            className="mt-1.5 self-start rounded-full border border-accent px-3 py-1 text-[13px] text-accent"
            style={{ opacity: step >= 7 ? 1 : 0, transition: fresh || reduce ? "none" : "opacity 300ms ease-out 250ms" }}
          >
            Balanced: debits equal credits
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="press min-h-11 self-start rounded-full border border-line-strong px-[18px] text-[15px] transition-colors hover:border-accent"
      >
        Replay the transfer
      </button>
    </div>
  );
}
