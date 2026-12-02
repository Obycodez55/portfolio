// Small shared pieces: page container, section heading, external-link icon.

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-[72px] ${className}`}>{children}</div>;
}

export function SectionHeading({ id, title, lead, aside }: { id?: string; title: string; lead?: string; aside?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h2 id={id} className="font-display text-[40px] font-semibold leading-tight tracking-[-0.02em] sm:text-[44px]">
          {title}
        </h2>
        {lead ? <p className="text-muted">{lead}</p> : null}
      </div>
      {aside}
    </div>
  );
}

export function ArrowUpRight({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function DownloadIcon({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </svg>
  );
}

// Every resume link goes through obycodez.com/resume (see next.config.ts).
export function ResumeButton({ label = "Resume", variant = "outline" }: { label?: string; variant?: "outline" | "solid" }) {
  const look =
    variant === "solid"
      ? "bg-accent text-accent-ink font-semibold"
      : "border border-line-strong font-medium transition-colors hover:border-accent hover:text-accent";
  return (
    <a href="/resume" target="_blank" rel="noreferrer" className={`press inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] no-underline ${look}`}>
      <DownloadIcon />
      {label}
    </a>
  );
}

export function ExternalPill({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="press inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line-strong px-[18px] text-[15px] no-underline transition-colors hover:border-accent hover:text-accent"
    >
      {children}
      <ArrowUpRight />
    </a>
  );
}
