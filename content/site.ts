// Everything the site says lives here. Edit this file to change jobs,
// projects, quotes, posts or links; the pages read from it.

export const person = {
  name: "Adebayo Obikoya",
  roles: ["Backend Engineer", "Product Engineer"],
  location: "Ibadan, Nigeria",
  email: "obikoyaadebayo55@gmail.com",
  // The intro counts years from here, so it never goes stale.
  careerStart: new Date("2023-10-01"),
  url: "https://obycodez.com",
  photo: "/images/photo.jpg",
};

export const links = {
  github: "https://github.com/Obycodez55",
  linkedin: "https://www.linkedin.com/in/adebayo-obikoya-557b0626a/",
  x: "https://x.com/obikoya_adebayo",
  substack: "https://obycodez.substack.com",
  medium: "https://medium.com/@obikoyaadebayo55",
};

export function yearsBuilding(now = new Date()) {
  const years = (now.getTime() - person.careerStart.getTime()) / (365.25 * 24 * 3600 * 1000);
  const rounded = Math.round(years);
  const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
  return words[rounded] ?? String(rounded);
}

export type Job = {
  company: string;
  role: string;
  dates: string;
  current?: boolean;
  url?: string;
  urlLabel?: string;
  about?: string;
  summary?: string;
  highlights?: string[];
  image?: { src: string; alt: string };
};

export const jobs: Job[] = [
  {
    company: "Rezidant",
    role: "Backend Engineer",
    dates: "Apr 2026 – Present",
    current: true,
    url: "https://rezidant.com",
    urlLabel: "rezidant.com",
    about:
      "A property platform for Africa: tenants pay rent monthly, and landlords and managers run their portfolios in one place. I’m the main backend contributor.",
    highlights: [
      "Wallets, rent and fee collection, payouts and reconciliation, with maker-checker approvals",
      "Tenant screening with KYC, credit bureau data and AI-assisted bank statement analysis",
      "Leasing with multi-party e-signing",
    ],
    image: { src: "/images/rezidant.jpg", alt: "The rezidant.com home page" },
  },
  {
    company: "PostPaddy",
    role: "Backend Developer",
    dates: "Feb 2025 – May 2026",
    url: "https://postpaddy.com",
    urlLabel: "postpaddy.com",
    about: "An AI marketing assistant for small businesses: ads, social posts, pages, campaigns and listings.",
    highlights: [
      "Moved a Laravel monolith to modular NestJS with full API compatibility and no cutover downtime",
      "Built a BullMQ engine for multi-step email and SMS campaigns",
      "Designed the multi-tenant data model behind PostPaddy Listings",
    ],
    image: { src: "/images/postpaddy.jpg", alt: "The postpaddy.com home page" },
  },
  {
    company: "Ckrowd Africa",
    role: "Backend Developer",
    dates: "Nov 2024 – Feb 2025",
    url: "https://ckrowd.com",
    urlLabel: "ckrowd.com",
    about:
      "Connects companies with vetted music and creative professionals across Africa and Latin America. I designed and built the APIs behind its apps.",
    image: { src: "/images/ckrowd.jpg", alt: "The ckrowd.com home page" },
  },
  {
    company: "The Seven",
    role: "Technical Lead",
    dates: "Oct 2023 – Nov 2024",
    url: "https://theseven.vercel.app",
    urlLabel: "theseven.vercel.app",
    summary:
      "Led backend work on client projects, set the team’s coding standards and review process, and taught students software engineering through hands-on projects.",
  },
  {
    company: "The Tros Initiative",
    role: "Backend Engineer",
    dates: "May – Aug 2024",
    url: "https://tros-landingpage.vercel.app",
    urlLabel: "tros-landingpage.vercel.app",
    summary: "Led a team of four building the backend for an IoT rewards app: QR-code identification, payments and rewards.",
  },
];

export type Testimonial = { quote: string; name: string; role: string; photo?: string };

export const testimonials: Testimonial[] = [
  {
    quote:
      "He is goal-driven and consistently delivers, proving his reliability across multiple collaborative projects. His backend expertise is exceptional.",
    name: "Ifeadi John Kennedy",
    role: "CEO, The Seven",
    photo: "/images/kennedy.jpg",
  },
  {
    quote:
      "His contributions to the backend of my project showed not only his technical skills but his team spirit and leadership.",
    name: "Oluwatimilehin Daniel Oke",
    role: "Cybersecurity Researcher",
    photo: "/images/daniel.jpg",
  },
  // TODO: add a quote from a Rezidant or PostPaddy colleague.
];

export type FunProject = { name: string; line: string; stack: string; url: string };

export const funProjects: FunProject[] = [
  {
    name: "Earshot",
    line: "Plays my Android phone’s audio through my Mac’s speakers, in sync, with one tap.",
    stack: "Swift · Android · scrcpy",
    url: "https://github.com/Obycodez55/earshot",
  },
  {
    name: "Quorum",
    line: "A multi-tenant voting API, still in progress: organizations and voting sessions work; voter accreditation and live results come next.",
    stack: "TypeScript · MongoDB",
    url: "https://github.com/Obycodez55/quorum",
  },
  {
    name: "Neusik",
    line: "Strips the background music out of audio and video and keeps the voice.",
    stack: "Next.js · Python · Demucs",
    url: "https://github.com/Obycodez55/neusik",
  },
  {
    name: "Funsies",
    line: "Head-tracked 3D in the browser: the scene shifts as you move your head.",
    stack: "Three.js · MediaPipe",
    url: "https://github.com/Obycodez55/funsies",
  },
];

export type Post = { title: string; source: "Substack" | "Medium"; date: string; url: string; placeholder?: boolean };

export const posts: Post[] = [
  {
    title: "I Let an AI Delete Things on My Machine. Here’s Why That Was Fine.",
    source: "Substack",
    date: "Jul 2026",
    url: links.substack,
  },
  // TODO: the Cliqpay double-entry ledger post, once it's on Substack.
  {
    title: "Why Validation Matters: Ensuring Data Integrity and Security in Backend Development",
    source: "Medium",
    date: "Dec 2024",
    url: links.medium,
  },
  {
    title: "Building and Publishing a CLI Tool with Node.js",
    source: "Medium",
    date: "Aug 2024",
    url: links.medium,
  },
];

export const interests = [
  "Technical product management",
  "AI engineering",
  "Finance and fintech",
  "Risk assessment",
  "Developer tools",
  "Teaching",
];
