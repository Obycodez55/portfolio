import Link from "next/link";
import { Container, ResumeButton } from "./ui";
import { ThemeToggle } from "./ThemeToggle";
import { person } from "@/content/site";

const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#writing", label: "Writing" },
  { href: "/#about", label: "About" },
];

export function Header() {
  return (
    <header>
      <Container className="flex flex-wrap items-center justify-between gap-4 py-7">
        <Link href="/" className="font-display text-lg font-semibold no-underline">
          {person.name}
        </Link>
        <div className="flex flex-wrap items-center gap-6">
          <nav aria-label="Main" className="flex flex-wrap items-center gap-6 text-[15px]">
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
      </Container>
    </header>
  );
}
