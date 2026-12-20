import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Container, ExternalPill } from "@/components/ui";
import { Reveal } from "@/components/motion/Reveal";
import { Terminal } from "@/components/motion/Terminal";
import { LedgerTransfer } from "@/components/motion/LedgerTransfer";
import { DemoVideo } from "@/components/motion/DemoVideo";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.name, description: project.tagline, url: `/projects/${project.slug}` },
  };
}

// Renders `code` spans written with backticks in the content file.
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") ? (
          <code key={i} className="rounded bg-well px-1.5 py-0.5 font-mono text-[0.88em]">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        ),
      )}
    </>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="font-display text-[28px] leading-tight font-semibold tracking-[-0.02em]">{children}</h2>;
}

// Case studies read like an article: one reading column (about 68 characters),
// 16px body text, and boxes only for the visuals.
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <Container className="pb-12 text-base">
      <Link
        href="/#projects"
        className="press inline-flex min-h-11 items-center rounded-full border border-line-strong px-[18px] text-[15px] no-underline transition-colors hover:border-accent"
      >
        Back to projects
      </Link>

      <header className="flex flex-col gap-4 pt-10 pb-8 md:pt-14 md:pb-10">
        <p className="text-sm text-accent">{project.tag}</p>
        <ViewTransition name={`project-title-${project.slug}`} share="morph" default="none">
          <h1 className="w-fit font-display text-[clamp(44px,6.5vw,88px)] leading-none font-semibold tracking-[-0.04em]">{project.name}</h1>
        </ViewTransition>
        <p className="max-w-[36ch] text-[clamp(19px,2vw,24px)] leading-snug text-ink-2">{project.tagline}</p>
        {project.links ? (
          <div className="flex flex-wrap gap-3 pt-2">
            {project.links.map((l) => (
              <ExternalPill key={l.url} href={l.url}>
                {l.label}
              </ExternalPill>
            ))}
          </div>
        ) : null}
      </header>

      <ViewTransition name={`project-media-${project.slug}`} share="morph" default="none">
        {project.image ? (
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl border border-line">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              priority
              sizes="(min-width: 1240px) 1100px, 94vw"
              className="object-cover"
              style={{ objectPosition: project.image.position ?? "center" }}
            />
          </div>
        ) : project.terminal ? (
          <div className="max-w-[860px]">
            <Terminal command={project.terminal.command} output={project.terminal.output} />
          </div>
        ) : (
          <div />
        )}
      </ViewTransition>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 sm:flex sm:flex-wrap sm:gap-x-10">
        {project.facts.map((f) => (
          <div key={f.label} className="flex min-w-0 flex-col gap-0.5">
            <dt className="text-xs tracking-[0.06em] text-muted uppercase">{f.label}</dt>
            <dd className="text-[15px] font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mx-auto flex max-w-[68ch] flex-col">
        <Reveal className="flex flex-col gap-4 pt-16">
          <H2>{project.why.heading}</H2>
          {project.why.body.map((p) => (
            <p key={p} className="text-ink-2">
              <Rich text={p} />
            </p>
          ))}
        </Reveal>

        {project.features ? (
          <section className="flex flex-col gap-4 pt-12">
            <H2>What it does</H2>
            <ul className="grid list-none gap-x-8 gap-y-3 p-0 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="relative pl-5 text-ink-2">
                  <span aria-hidden="true" className="absolute top-[10px] left-0 size-1.5 rounded-full bg-accent" />
                  <Rich text={f} />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>

      {project.demo ? (
        <section className="flex flex-col gap-6 pt-16">
          <div className="mx-auto w-full max-w-[68ch]">
            <H2>See it work</H2>
          </div>
          <DemoVideo {...project.demo} />
        </section>
      ) : null}

      {project.ledgerDemo ? (
        <section className="flex flex-col gap-6 pt-16">
          <div className="mx-auto w-full max-w-[68ch]">
            <H2>How a transfer moves</H2>
          </div>
          <LedgerTransfer />
        </section>
      ) : null}

      <div className="mx-auto flex max-w-[68ch] flex-col">
        {project.architecture ? (
          <section className="flex flex-col gap-4 pt-16">
            <H2>What it’s made of</H2>
            <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {project.architecture.map((a) => (
                <div key={a.name} className="flex flex-col">
                  <dt className="font-semibold">{a.name}</dt>
                  <dd className="text-[15px] text-muted">{a.detail}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}

        <section className="flex flex-col gap-6 pt-16">
          <H2>Decisions that mattered</H2>
          <ol className="flex list-none flex-col gap-8 p-0">
            {project.decisions.map((d, i) => (
              <li key={d.title}>
                <Reveal className="grid grid-cols-[36px_minmax(0,1fr)] gap-x-2">
                  <span className="pt-0.5 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-display text-lg font-semibold">{d.title}</h3>
                    <p className="text-ink-2">
                      <Rich text={d.body} />
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-3 pt-16 pb-20">
          <H2>Where it is now</H2>
          <p className="text-ink-2">{project.status}</p>
        </section>
      </div>

      <Link
        href={`/projects/${next.slug}`}
        className="press flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-surface px-8 py-7 no-underline transition-colors hover:border-line-strong"
      >
        <span className="text-sm text-muted">Next project</span>
        <span className="font-display text-[28px] font-semibold">{next.name}</span>
      </Link>
    </Container>
  );
}
