"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { jobs, type Job } from "@/content/site";
import { ExternalPill, SectionHeading } from "./ui";
import { GlowCard } from "./motion/GlowCard";
import { Reveal } from "./motion/Reveal";

// After Aceternity's Timeline: each company stays pinned while its entry
// scrolls past, and the line fills as you read down.
export function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 60%"] });

  return (
    <section aria-labelledby="experience" className="flex flex-col gap-12 py-16">
      <SectionHeading id="experience" title="Experience" />
      <ol ref={list} className="relative flex list-none flex-col gap-14 p-0">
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
              <div className="flex min-w-0 flex-col gap-4 pl-3 md:pl-0">
                <div className="flex flex-col gap-1 md:hidden">
                  <JobTitle job={job} />
                </div>
                <JobBody job={job} />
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
      {job.current ? (
        <span className="mt-1 self-start rounded-full border border-accent px-3 text-[13px] text-accent">Current</span>
      ) : null}
    </>
  );
}

function JobBody({ job }: { job: Job }) {
  if (!job.image) {
    return (
      <div className="flex flex-col gap-3 rounded-[20px] border border-line p-7">
        <span className="font-semibold">{job.role}</span>
        <p className="max-w-[62ch] text-ink-2">{job.summary}</p>
        {job.url ? <ExternalPill href={job.url}>{job.urlLabel}</ExternalPill> : null}
      </div>
    );
  }
  return (
    <GlowCard className="grid items-center gap-8 p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="flex min-w-0 flex-col gap-4">
        <span className="font-semibold">{job.role}</span>
        <p className="text-ink-2">{job.about}</p>
        {job.highlights ? (
          <ul className="flex flex-col gap-2 pl-5 text-ink-2 marker:text-muted [list-style:disc]">
            {job.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        ) : null}
        {job.url ? <ExternalPill href={job.url}>{job.urlLabel}</ExternalPill> : null}
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] border border-line">
        <Image src={job.image.src} alt={job.image.alt} fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover object-top" />
      </div>
    </GlowCard>
  );
}
