// Featured projects and their case studies.
// Cliqpay's case study is the approved design. Stakeout, MSSNUI Finance, Haystack
// and PNest are drafts written from their READMEs and repos: review before launch.

export type Fact = { label: string; value: string };
export type Decision = { title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  tag: string;
  tagline: string;
  card: string;
  stack: string;
  image?: { src: string; alt: string; position?: string };
  terminal?: { command: string; output: string[] };
  links?: { label: string; url: string }[];
  facts: Fact[];
  why: { heading: string; body: string[] };
  features?: string[];
  ledgerDemo?: boolean;
  // A recorded walkthrough; each moment jumps the video to that second.
  demo?: { src: string; poster: string; label: string; moments: { at: number; title: string }[] };
  architecture?: { name: string; detail: string }[];
  decisions: Decision[];
  status: string;
  draft?: boolean;
};

export const projects: Project[] = [
  {
    slug: "cliqpay",
    name: "Cliqpay",
    tag: "Building · 2026",
    tagline: "A peer-to-peer payments app for Nigeria, built on a double-entry ledger.",
    card: "A peer-to-peer payments app for Nigeria: send money to a username, request it back, split a bill. I lead it and wrote the backend: a double-entry ledger, KYC and fraud checks.",
    stack: "NestJS · PostgreSQL · BullMQ · Kora",
    image: { src: "/images/cliqpay-landing.jpg", alt: "Cliqpay’s landing page design: pay your friends in a tap" },
    facts: [
      { label: "Role", value: "Founder, backend engineer" },
      { label: "Timeline", value: "May 2026 – present" },
      { label: "Stack", value: "NestJS, PostgreSQL, TypeORM, Redis, BullMQ, Kora" },
      { label: "Status", value: "Backend deployed; mobile and admin in progress" },
    ],
    why: {
      heading: "Why I built it",
      body: [
        "My brother told me about Venmo and suggested I build something like it. I wanted to know whether a social wallet could work in Nigeria: send money to a username, ask for it back, split a bill, see what friends are paying for. The research turned into Cliqpay.",
      ],
    },
    features: [
      "Transfers by username or email",
      "Money requests and bill splitting",
      "A social feed with comments and reactions",
      "KYC, fraud prevention and AML checks",
    ],
    ledgerDemo: true,
    architecture: [
      { name: "Mobile app", detail: "Expo, React Native" },
      { name: "Admin app", detail: "Next.js" },
      { name: "API", detail: "NestJS: transfers, requests, KYC, fraud and AML checks" },
      { name: "Ledger", detail: "PostgreSQL, append-only" },
      { name: "Jobs", detail: "Redis, BullMQ" },
      { name: "Providers", detail: "Kora, Prembly" },
    ],
    decisions: [
      {
        title: "Money is a ledger, not a balance column",
        body: "A balance column works in a demo, but when it’s wrong it can’t explain why. Every wallet is a liability, the money Kora holds for us is an asset, and every transaction must balance.",
      },
      {
        title: "History is append-only",
        body: "Mistakes are corrected with compensating transactions, never by editing the past. Balances are cached for fast reads, but the ledger stays the source of truth.",
      },
      {
        title: "Retries can’t send money twice",
        body: "Accounts are locked in a fixed order before balances are checked, and every money movement carries an idempotency key. I tested the invariants with property-based fuzzing and concurrent-load tests.",
      },
      {
        title: "The ledger can’t prove the provider agrees",
        body: "The ledger proves our books agree with themselves. Reconciliation against Kora is what proves they agree with the money that actually moved, and it flags drift for review.",
      },
    ],
    // TODO: launch date and first users, once live.
    status: "The backend is deployed to staging. A team of friends is building the Expo mobile app and the admin dashboard against its API.",
  },
  {
    slug: "stakeout",
    name: "Stakeout",
    tag: "Building · 2026",
    tagline: "Watches a live stream for you and tells you when something happens.",
    card: "Paste a live stream link and say what you care about in plain English. Stakeout listens, builds a timeline of moments and sends an alert that links back to the exact point where it happened.",
    stack: "FastAPI · Redis Streams · PostgreSQL · Next.js",
    image: { src: "/images/stakeout-timeline.jpg", alt: "Stakeout’s hype graph above a moment card: City go 3-0 up" },
    links: [{ label: "GitHub", url: "https://github.com/Obycodez55/stakeout" }],
    facts: [
      { label: "Role", value: "Sole engineer" },
      { label: "Timeline", value: "December 2026 – present" },
      { label: "Stack", value: "Python, FastAPI, Redis Streams, PostgreSQL, Next.js" },
      { label: "Status", value: "First version runs locally; not live yet" },
    ],
    why: {
      heading: "Why I built it",
      body: [
        "Live streams are hard to follow when you can’t sit through the whole thing. You leave one running, look away for a few minutes, and you’ve missed the announcement, the goal or the price reveal you were waiting for. Stakeout does the watching.",
      ],
    },
    demo: {
      src: "/videos/stakeout-demo.mp4",
      poster: "/images/stakeout-poster.jpg",
      label: "Stakeout demo, 95 seconds",
      moments: [
        { at: 0, title: "The problem" },
        { at: 9, title: "Paste a live link" },
        { at: 18, title: "Say what to watch for" },
        { at: 27, title: "The timeline builds" },
        { at: 36, title: "Jump from a hype peak" },
        { at: 45, title: "Open the stream at that second" },
        { at: 68, title: "The alert on Telegram" },
        { at: 75, title: "How it works" },
        { at: 85, title: "What’s next" },
      ],
    },
    features: [
      "Follows YouTube and Twitch live streams",
      "Alerts written in plain English: “Tell me when someone scores”",
      "A live timeline of moments, with a graph of the stream’s energy",
      "Alerts on Telegram or web push",
      "Every moment links to that point in the stream",
    ],
    architecture: [
      { name: "Capture", detail: "streamlink and ffmpeg, in short segments" },
      { name: "Perception", detail: "Speech to text, chat, audio and scene changes" },
      { name: "Understanding", detail: "Moments timeline and hype meter" },
      { name: "Triggers", detail: "Plain-English rules checked against the transcript" },
      { name: "Delivery", detail: "Live web app, web push, Telegram" },
      { name: "Plumbing", detail: "Python workers on Redis Streams, PostgreSQL" },
    ],
    decisions: [
      {
        title: "Each stream is processed once",
        body: "Everyone following a stream shares one capture and one timeline, so the cost of running models grows with the number of streams, not the number of followers.",
      },
      {
        title: "Alerts don’t wait for the timeline",
        body: "Triggers read the transcript directly instead of waiting for a moment to be written. A cheap filter runs first, then a fast model, then a stronger one to confirm, because an alert has to arrive while it still matters.",
      },
      {
        title: "No model is wired in",
        body: "Speech, vision and language models sit behind one interface, so switching provider is a configuration change and development can run on local models.",
      },
      {
        title: "Recorded streams are the test bed",
        body: "A live stream can’t be rerun. Recorded ones can be replayed through the same pipeline, which makes trigger accuracy and delay something to measure instead of guess.",
      },
    ],
    status: "The first version took about two weeks and isn’t live yet: I’m still working out how to host it sustainably, since running AI models on live streams costs money. Next are a browser extension, “What did I miss?” catch-ups and questions answered with timestamps.",
    draft: true,
  },
  {
    slug: "mssnui-finance",
    name: "MSSNUI Finance",
    tag: "In use · 2025",
    tagline: "Bookkeeping for a student society with 22 committees, moved off spreadsheets.",
    card: "Replaced spreadsheet bookkeeping for the Muslim Students’ Society at the University of Ibadan: 22 committees, two-approver workflows and AI-assisted bank reconciliation.",
    stack: "Next.js · PostgreSQL · Prisma",
    image: { src: "/images/mssnui-dashboard.jpg", alt: "The MSSNUI Finance dashboard, with sample figures", position: "left top" },
    facts: [
      { label: "Role", value: "Sole engineer" },
      { label: "For", value: "MSSN, University of Ibadan" },
      { label: "Stack", value: "Next.js, PostgreSQL (Neon), Prisma, NextAuth, Zod" },
      { label: "Status", value: "In use by the society’s finance team" },
    ],
    why: {
      heading: "The problem",
      body: [
        "The society’s money was tracked in spreadsheets across 22 committees, with each financial year (a Hijri year, or regime) starting from scratch. Balances had to be worked out by hand, and nobody could see who changed what.",
      ],
    },
    features: [
      "Five transaction types: income, withdrawal, committee transfer, society expense and bank charge",
      "Balances calculated from transactions, never typed in",
      "One Google account per committee leader, with access to their own committee only",
      "Bank statement import, matched against recorded transactions",
      "A full audit log of every financial change",
    ],
    decisions: [
      {
        title: "Balances are derived, not stored",
        body: "Every balance is computed from the transactions behind it, so a wrong number can always be traced back to the entry that caused it.",
      },
      {
        title: "Confidential by default",
        body: "The Society’s own balance is masked across the app. Officers can reveal it on their screen, and every report and export has a presentation version that leaves it out while still showing spending.",
      },
      {
        title: "Access follows the committee structure",
        body: "Only allow-listed finance officers get full access. Committee leaders sign in with Google and land straight on their own committee.",
      },
    ],
    status: "Running for the current regime, with financial data organised by Hijri year.",
    draft: true,
  },
  {
    slug: "haystack",
    name: "Haystack",
    tag: "Side project · 2025–2026",
    tagline: "One payments API over Paystack, Stripe and Flutterwave.",
    card: "One API over Paystack, Stripe and Flutterwave, with routing, automatic fallback and reconciliation, documented down to the architecture.",
    stack: "NestJS · PostgreSQL",
    image: { src: "/images/haystack.jpg", alt: "Haystack’s documentation site", position: "top" },
    links: [
      { label: "Documentation", url: "https://haystack-one.vercel.app" },
      { label: "GitHub", url: "https://github.com/Obycodez55/haystack" },
    ],
    facts: [
      { label: "Role", value: "Designer and engineer" },
      { label: "Timeline", value: "2025 – 2026" },
      { label: "Stack", value: "NestJS, PostgreSQL, Redis, BullMQ" },
      { label: "Status", value: "In development; docs public" },
    ],
    why: {
      heading: "The problem",
      body: [
        "A business that takes payments through one provider is stuck with that provider’s outages, fees and API. Adding a second means a second integration: different APIs, webhooks and error codes, plus retry logic and reconciliation across both.",
      ],
    },
    features: [
      "One payment API in front of Paystack, Stripe and Flutterwave",
      "Priority-based routing with automatic fallback when a provider fails",
      "Incoming and outgoing webhooks",
      "A payment state machine with an audit trail",
      "Multi-tenancy with API keys, test and live modes, and team roles",
    ],
    decisions: [
      {
        title: "One adapter per provider",
        body: "Each provider sits behind the same interface, so routing and fallback never deal with provider-specific APIs or error codes.",
      },
      {
        title: "A modular monolith first",
        body: "Auth, tenants and payments are separate modules in one service. They can be split out later if load demands it, without paying for distributed systems on day one.",
      },
      {
        title: "Payments are a state machine",
        body: "Every payment moves through explicit states, and every transition is recorded, so a stuck or disputed payment can always be explained.",
      },
    ],
    status: "In development. The product, architecture and API docs are public.",
    draft: true,
  },
  {
    slug: "pnest",
    name: "PNest CLI",
    tag: "Open source · 2025",
    tagline: "A command-line wrapper around the NestJS CLI that starts projects from fuller templates.",
    card: "Wraps the NestJS CLI and scaffolds new projects from templates, like a REST API with health checks and Swagger already set up. Nest commands pass straight through, and plugins add logging or validated config in one command.",
    stack: "TypeScript · Node.js",
    terminal: {
      command: "pnest template rest-api --name my-api",
      output: [
        "Creating new project from rest-api template...",
        "Processing template files...",
        "Installing dependencies...",
        "Initialized empty Git repository in /Users/you/code/my-api/.git/",
        "Project created successfully in my-api!",
        "Next steps:",
        "  cd my-api",
        "  npm run start:dev",
      ],
    },
    links: [{ label: "GitHub", url: "https://github.com/Obycodez55/pnest" }],
    facts: [
      { label: "Role", value: "Author" },
      { label: "Version", value: "0.1.0" },
      { label: "Stack", value: "TypeScript, Node.js, Commander" },
      { label: "Status", value: "Early prototype; not on npm yet" },
    ],
    why: {
      heading: "Why it exists",
      body: [
        "`nest new` gives you a minimal starter, so the same setup (validation, Swagger, an API prefix, a response format, Docker) gets redone by hand for every new service. PNest keeps that setup in templates and puts the usual Nest commands behind the same `pnest` command.",
      ],
    },
    features: [
      "`pnest new`, `build`, `start` and `generate` forwarded to the Nest CLI with the same arguments",
      "A rest-api template with an API prefix, validation, Swagger and a standard response shape",
      "Options for Docker files, skipping install and skipping git",
      "A plugin system, starting with a logger plugin (Winston or Pino)",
    ],
    decisions: [
      {
        title: "Forward, don’t reimplement",
        body: "PNest passes Nest commands through unchanged, using the project’s own Nest CLI when there is one, so it never drifts from what Nest itself does.",
      },
      {
        title: "Templates over generators",
        body: "A template is a real project you can read and run, which makes it easier to keep current than code that writes code.",
      },
    ],
    status: "Version 0.1.0. Nest commands and templates work; plugins are recorded but can’t install until they’re published to npm.",
    draft: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
