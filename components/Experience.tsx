"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { jobs, type Job } from "@/content/site";
import { ExternalPill, SectionHeading } from "./ui";
import { Reveal } from "./motion/Reveal";

// After Aceternity's Timeline. Each company stays pinned while its entry scrolls
// past and the accent line fills as you read. The line's tip sits at 60% of the
// viewport, so anything that crosses that height has been "reached": its dot
// lights, its sentence brightens and, for jobs with a logo, the logo comes to life.
const REACHED = { margin: "0px 0px -40% 0px", once: true } as const;

export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 60%"] });

  return (
    <section aria-labelledby="experience" className="flex flex-col gap-10 py-12 md:gap-12 md:py-16">
      <SectionHeading id="experience" title="Experience" />
      <ol ref={list} className="relative flex list-none flex-col gap-16 p-0">
        <span aria-hidden="true" className="absolute top-2.5 bottom-0 left-[13px] w-0.5 rounded bg-line md:left-[223px]" />
        <motion.span
          aria-hidden="true"
          className="absolute top-2.5 bottom-0 left-[13px] w-0.5 origin-top rounded md:left-[223px]"
          style={{
            scaleY: reduce ? 1 : scrollYProgress,
            background: "linear-gradient(to bottom, var(--accent), color-mix(in srgb, var(--accent) 35%, transparent))",
          }}
        />
        {jobs.map((job) => (
          <li key={job.company}>
            <Reveal className="grid grid-cols-[28px_minmax(0,1fr)] md:grid-cols-[200px_48px_minmax(0,1fr)]">
              <div className="sticky top-24 hidden flex-col gap-1 self-start pr-3 md:flex">
                <JobTitle job={job} />
              </div>
              <div className="flex justify-center pt-1">
                <span className="relative size-3.5 rounded-full border-2 border-accent bg-bg" />
              </div>
              <div className="grid min-w-0 items-start gap-9 pl-3 md:pl-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
                <div className="flex min-w-0 flex-col gap-4">
                  <div className="flex flex-col gap-1 md:hidden">
                    <JobTitle job={job} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="font-semibold">{job.role}</span>
                    {job.about ? <span className="max-w-[62ch] text-[15px] text-muted">{job.about}</span> : null}
                  </div>
                  <ul className="flex list-none flex-col gap-4 p-0">
                    {job.points.map((p) => (
                      <Point key={p} text={p} />
                    ))}
                  </ul>
                  {job.url ? <ExternalPill href={job.url}>{job.urlLabel}</ExternalPill> : null}
                </div>
                <JobMedia job={job} />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

function JobTitle({ job }: { job: Job }) {
  return (
    <>
      <h3 className="font-display text-2xl leading-tight font-semibold tracking-[-0.02em]">{job.company}</h3>
      <span className="text-sm text-muted">{job.dates}</span>
      {job.current ? <span className="mt-1 self-start rounded-full border border-accent px-3 text-[13px] text-accent">Current</span> : null}
    </>
  );
}

// One sentence on a branch of the timeline. Lights when the line reaches it.
function Point({ text }: { text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, REACHED);
  const reduce = useReducedMotion();
  const on = reached || !!reduce;
  return (
    <li ref={ref} className={`relative max-w-[62ch] transition-colors duration-[400ms] ease-out ${on ? "text-ink" : "text-muted"}`}>
      <span
        aria-hidden="true"
        className={`absolute top-[9px] -left-[30px] size-2 rounded-full border-[1.5px] transition-colors duration-300 ease-out md:-left-7 ${
          on ? "border-accent bg-accent" : "border-line-strong bg-bg"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute top-[12.5px] -left-[21px] h-px w-[13px] transition-colors duration-300 md:-left-[19px] ${on ? "bg-accent" : "bg-line-strong"}`}
      />
      {text.split(/(\{[^}]+\})/).map((part, i) =>
        part.startsWith("{") ? (
          <span key={i} className={`font-mono text-[0.94em] transition-colors duration-[400ms] ${on ? "text-accent" : ""}`}>
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </li>
  );
}

function JobMedia({ job }: { job: Job }) {
  if (job.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line">
        <Image src={job.image.src} alt={job.image.alt} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover object-top" />
      </div>
    );
  }
  if (job.logo) return <LivingLogo logo={job.logo} />;
  return null;
}

// The logo waits dimmed and colourless until the line reaches it, then comes up
// to full colour (500ms) as a soft accent glow swells behind it, once. With a
// mouse it tilts a few degrees towards the pointer and springs back.
function LivingLogo({ logo }: { logo: NonNullable<Job["logo"]> }) {
  const ref = useRef<HTMLDivElement>(null);
  const reached = useInView(ref, REACHED);
  const reduce = useReducedMotion();
  const on = reached || !!reduce;
  const px = useSpring(0, { stiffness: 220, damping: 18 });
  const py = useSpring(0, { stiffness: 220, damping: 18 });
  const rotateY = useTransform(px, [-0.5, 0.5], [-10, 10]);
  const rotateX = useTransform(py, [-0.5, 0.5], [8, -8]);

  function move(e: React.PointerEvent) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  }
  function leave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className="relative flex items-center justify-center self-center py-6" style={{ perspective: 600 }}>
      <motion.span
        aria-hidden="true"
        className="absolute size-40 rounded-full"
        style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 22%, transparent), transparent 70%)" }}
        initial={false}
        animate={on ? { opacity: [0, 1, 0.55], scale: [0.6, 1.15, 1] } : { opacity: 0, scale: 0.6 }}
        transition={{ duration: 1.1, ease: [0.23, 1, 0.32, 1] }}
      />
      <motion.div
        className="relative"
        style={{ rotateX, rotateY }}
        initial={false}
        animate={on ? { opacity: 1, filter: "grayscale(0)" } : { opacity: 0.4, filter: "grayscale(1)" }}
        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      >
        <Image src={logo.dark} alt={logo.alt} width={130} height={90} className="h-auto w-[120px] dark:hidden" />
        <Image src={logo.light} alt="" aria-hidden="true" width={130} height={90} className="hidden h-auto w-[120px] dark:block" />
      </motion.div>
    </div>
  );
}
