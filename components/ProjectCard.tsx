import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import { GlowCard } from "./motion/GlowCard";
import { Terminal } from "./motion/Terminal";

// The image and title share a ViewTransition name with the case study header,
// so clicking a card grows them into that page (400ms).
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="press block min-w-0 no-underline">
      <GlowCard radius={20} className="flex h-full flex-col gap-5 p-4 pb-7">
        <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
          {project.image ? (
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 560px, 92vw"
                className="object-cover"
                style={{ objectPosition: project.image.position ?? "center" }}
              />
            </div>
          ) : project.terminal ? (
            <Terminal command={project.terminal.command} output={project.terminal.output} compact />
          ) : (
            <div />
          )}
        </ViewTransition>
        <div className="flex flex-col gap-2 px-3">
          <span className="text-[13px] text-accent">{project.tag}</span>
          <ViewTransition name={`project-title-${project.slug}`} share="morph" default="none">
            <h3 className="w-fit font-display text-[26px] font-semibold text-ink">{project.name}</h3>
          </ViewTransition>
          <p className="text-ink-2">{project.card}</p>
          <span className="text-sm text-muted">{project.stack}</span>
        </div>
      </GlowCard>
    </Link>
  );
}
