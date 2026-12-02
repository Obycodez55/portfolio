import { Container } from "./ui";
import { links, person } from "@/content/site";

const elsewhere = [
  { label: "GitHub", href: links.github },
  { label: "LinkedIn", href: links.linkedin },
  { label: "X", href: links.x },
  { label: "Substack", href: links.substack },
  { label: "Medium", href: links.medium },
];

export function Footer() {
  return (
    <footer>
      <Container className="flex flex-wrap justify-between gap-5 pt-6 pb-12 text-[15px] text-muted">
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-6">
          {elsewhere.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="text-ink-2 transition-colors hover:text-accent">
              {l.label}
            </a>
          ))}
        </nav>
        <span>© {new Date().getFullYear()} {person.name}</span>
      </Container>
    </footer>
  );
}
