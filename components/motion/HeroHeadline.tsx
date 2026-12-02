"use client";

import { motion } from "motion/react";

const EASE = [0.23, 1, 0.32, 1] as const;
const LEAD = "I build the systems products run on, and I care whether the product is".split(" ");

// Words rise 40ms apart (500ms each), then a box with a pointer draws around
// "worth building" once (after Aceternity's Pointer Highlight).
export function HeroHeadline() {
  const boxDelay = LEAD.length * 0.04 + 0.5;
  return (
    <h1 className="font-display text-[clamp(38px,4.1vw,60px)] font-semibold leading-[1.08] tracking-[-0.03em]">
      <span className="sr-only">I build the systems products run on, and I care whether the product is worth building.</span>
      <span aria-hidden="true">
        {LEAD.map((word, i) => (
          <motion.span
            key={i}
            className="mr-[0.24em] inline-block"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: i * 0.04 }}
          >
            {word}
          </motion.span>
        ))}
        <motion.span
          className="relative inline-block whitespace-nowrap text-accent"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: LEAD.length * 0.04 }}
        >
          worth building
          {/* The box is revealed from its top-left corner, then the pointer lands on the far corner. */}
          <motion.span
            className="absolute -inset-x-2 -inset-y-0.5 rounded-md border-[1.5px] border-accent"
            initial={{ clipPath: "inset(0% 100% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.6, ease: EASE, delay: boxDelay }}
          />
          <motion.svg
            width="20"
            height="22"
            viewBox="0 0 20 22"
            className="absolute -right-[27px] -bottom-[23px]"
            initial={{ opacity: 0, x: -10, y: -10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: boxDelay }}
          >
            <path d="M2 2 L8.5 20 L11 12.5 L18.5 10 Z" fill="var(--accent)" stroke="var(--bg)" strokeWidth="1.5" strokeLinejoin="round" />
          </motion.svg>
        </motion.span>
        <motion.span
          className="inline-block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: LEAD.length * 0.04 }}
        >
          .
        </motion.span>
      </span>
    </h1>
  );
}
