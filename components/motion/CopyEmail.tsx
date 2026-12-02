"use client";

import { useState } from "react";

// The old site threw confetti here; now the button just says it worked.
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <a href={`mailto:${email}`} className="break-all text-[clamp(18px,2.2vw,28px)] font-medium text-accent">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="press inline-flex min-h-11 min-w-[124px] items-center justify-center gap-2 rounded-full border border-line-strong px-[18px] text-[15px] transition-colors hover:border-accent"
        aria-live="polite"
      >
        {copied ? (
          <>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="text-accent">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Copied
          </>
        ) : (
          "Copy email"
        )}
      </button>
    </div>
  );
}
