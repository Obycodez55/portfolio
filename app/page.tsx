import Image from "next/image";
import { Container, SectionHeading, ArrowUpRight, ResumeButton } from "@/components/ui";
import { DotField } from "@/components/motion/DotField";
import { HeroHeadline } from "@/components/motion/HeroHeadline";
import { Reveal } from "@/components/motion/Reveal";
import { CopyEmail } from "@/components/motion/CopyEmail";
import { Experience } from "@/components/Experience";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { funProjects, interests, person, posts, testimonials, yearsBuilding } from "@/content/site";

export default function Home() {
  const years = yearsBuilding();
  return (
    <>
      <section aria-label="Introduction" className="relative">
        <DotField />
        <Container className="relative grid items-center gap-16 pt-6 pb-14 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] md:pt-16 md:pb-24">
          <div className="flex min-w-0 flex-col gap-6 md:gap-7">
            {/* On phones the photo sits up here, small, instead of a full-width block below. */}
            <Image src={person.photo} alt={person.name} width={88} height={88} priority className="size-[88px] rounded-2xl border border-line object-cover object-[50%_30%] md:hidden" />
            <p className="text-sm text-muted md:text-[15px]">
              {person.roles.join(" · ")} · {person.location}
            </p>
            <HeroHeadline />
            <Reveal delay={0.75}>
              <p className="max-w-[54ch] text-base text-ink-2 md:text-lg">
                For about {years} years I’ve been building software professionally and solving the problems that come with it,
                mostly in the part users never see: APIs, data models, queues and the rules that keep data correct. I’ve led teams,
                taught students, and I build things on the side, some serious and some just for fun. Writing code keeps getting
                cheaper. Knowing what to build, and building it so it holds up, does not.
              </p>
            </Reveal>
            <Reveal delay={0.85} className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <a href="#experience" className="press inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink no-underline">
                See my experience
              </a>
              <ResumeButton label="Download my resume" />
              <a href="#contact" className="press inline-flex min-h-12 items-center justify-center rounded-full px-4 font-medium text-ink-2 no-underline transition-colors hover:text-accent">
                Get in touch
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-line md:block">
            <Image src={person.photo} alt={person.name} fill priority sizes="(min-width: 768px) 480px, 92vw" className="object-cover object-[50%_30%]" />
          </Reveal>
        </Container>
      </section>

      <Container>
        <Experience />

        <section aria-labelledby="testimonials" className="flex flex-col gap-8 py-12 md:py-16">
          <SectionHeading id="testimonials" title="What people say" />
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <figure className="flex h-full flex-col justify-between gap-7 rounded-[20px] border border-line bg-surface p-7">
                  <blockquote className="text-lg leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="flex items-center gap-3.5">
                    {t.photo ? <Image src={t.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" /> : null}
                    <span className="flex flex-col">
                      <span className="font-semibold">{t.name}</span>
                      <span className="text-sm text-muted">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="projects" className="flex flex-col gap-8 py-12 md:py-16">
          <SectionHeading id="projects" title="Projects" lead="Things I’ve built outside my jobs." />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 0.06} className="min-w-0">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
          <div className="flex flex-col gap-5 pt-6">
            <div className="flex flex-col gap-1.5">
              <h3 className="font-display text-[26px] font-semibold">Built for fun</h3>
              <p className="text-muted">Small things I made because I wanted them to exist. Each one links to its code.</p>
            </div>
            <ul className="grid list-none gap-3 p-0 sm:grid-cols-2 xl:grid-cols-4">
              {funProjects.map((f, i) => (
                <li key={f.name}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <a
                      href={f.url}
                      target="_blank"
                      rel="noreferrer"
                      className="press group flex h-full flex-col gap-2 rounded-2xl border border-line p-6 no-underline transition-colors hover:border-line-strong"
                    >
                      <span className="flex items-center justify-between gap-2 font-semibold">
                        {f.name}
                        <ArrowUpRight size={16} className="text-muted transition-colors group-hover:text-accent" />
                      </span>
                      <span className="text-[15px] text-ink-2">{f.line}</span>
                      <span className="mt-auto text-[13px] text-muted">{f.stack}</span>
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="writing" className="flex flex-col gap-8 py-12 md:py-16">
          <SectionHeading id="writing" title="Writing" />
          <ul className="grid list-none gap-4 p-0 md:grid-cols-2">
            {posts.map((post, i) => (
              <li key={post.title}>
                <Reveal delay={(i % 2) * 0.05} className="h-full">
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noreferrer"
                    className="press flex h-full flex-col gap-2.5 rounded-[14px] border border-line bg-surface px-6 py-6 no-underline transition-colors hover:border-line-strong"
                  >
                    <span className="text-[13px] text-muted">
                      {post.source} · {post.date}
                    </span>
                    <span className="text-[19px] font-semibold">{post.title}</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about" className="grid gap-8 py-12 md:grid-cols-2 md:gap-12 md:py-16">
          <div className="flex flex-col gap-5">
            <h2 id="about" className="font-display text-[40px] font-semibold tracking-[-0.02em]">
              About
            </h2>
            <p className="max-w-[60ch] text-ink-2">
              I study Computer Science at the University of Ibadan, where I made the Dean’s Roll of Honour in 2023 and 2024. I also
              teach: I mentored students at The Seven and facilitated backend sessions at #Buildwithoyo. I’m growing toward
              technical product management, where decisions about the system and the product meet.
            </p>
          </div>
          <div className="flex flex-col gap-4 pt-3">
            <span className="text-sm text-muted">Interested in</span>
            <ul className="flex list-none flex-wrap gap-2.5 p-0">
              {interests.map((x) => (
                <li key={x} className="rounded-full border border-line-strong px-4 py-2">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="contact" className="pt-12 pb-10 md:pt-20 md:pb-12">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-3xl border border-line bg-surface p-[clamp(32px,6vw,72px)]">
              <h2 id="contact" className="max-w-[20ch] font-display text-[clamp(34px,4.4vw,60px)] leading-[1.08] font-semibold tracking-[-0.03em]">
                Have something worth building? Let’s talk.
              </h2>
              <CopyEmail email={person.email} />
              <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
                <ResumeButton label="Download my resume" variant="solid" />
                <span className="text-sm text-muted">Always the latest version.</span>
              </div>
            </div>
          </Reveal>
        </section>
      </Container>
    </>
  );
}
