import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { links, person } from "@/content/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-sora", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains", display: "swap" });

const description =
  "Adebayo Obikoya is a backend and product engineer in Ibadan, Nigeria, building the systems products run on: APIs, data models, queues and ledgers.";

export const metadata: Metadata = {
  metadataBase: new URL(person.url),
  title: { default: `${person.name} · Backend and product engineer`, template: `%s · ${person.name}` },
  description,
  authors: [{ name: person.name, url: person.url }],
  openGraph: {
    type: "website",
    siteName: person.name,
    title: `${person.name} · Backend and product engineer`,
    description,
    url: person.url,
  },
  twitter: { card: "summary_large_image", creator: "@obikoya_adebayo" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1013" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${person.url}/#person`,
  name: person.name,
  givenName: "Adebayo",
  familyName: "Obikoya",
  additionalName: ["Yusuf", "Joseph"],
  alternateName: person.alternateNames,
  description,
  url: person.url,
  mainEntityOfPage: person.url,
  image: `${person.url}${person.photo}`,
  jobTitle: "Backend Engineer",
  address: { "@type": "PostalAddress", addressLocality: "Ibadan", addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Ibadan" },
  knowsAbout: ["Backend engineering", "Product engineering", "Payments", "Ledgers", "NestJS", "PostgreSQL"],
  sameAs: [links.github, links.linkedin, links.x, links.substack, links.medium],
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: person.name,
  alternateName: ["obycodez", ...person.alternateNames],
  url: person.url,
  publisher: { "@id": `${person.url}/#person` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${sora.variable} ${mono.variable}`}>
      <body className="bg-bg text-ink">
        <script
          type="application/ld+json"
          // JSON-LD for search engines: who this site is about.
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd, siteJsonLd]) }}
        />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
          >
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
