import Link from "next/link";
import { Container, ResumeButton } from "./ui";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { person } from "@/content/site";

export const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#writing", label: "Writing" },
  { href: "/#about", label: "About" },
];

// Desktop: name, links, Resume, theme. Phones: name, theme and a menu button
// that opens the links and the resume, so the header stays one row.
export function Header() {
  return (
    <header className="relative z-20">
      <Container className="flex items-center justify-between gap-4 py-5 md:py-7">
        <Link href="/" className="font-display text-lg font-semibold no-underline">
          {person.name}
        </Link>
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Main" className="flex items-center gap-6 text-[15px]">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-ink-2 no-underline transition-colors hover:text-accent">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ResumeButton />
            <ThemeToggle />
          </div>
        </div>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <MobileMenu items={nav} />
        </div>
      </Container>
    </header>
  );
}
