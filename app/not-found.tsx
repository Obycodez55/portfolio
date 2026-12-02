import Link from "next/link";
import { Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-6 py-32">
      <p className="text-[15px] text-accent">404</p>
      <h1 className="font-display text-5xl font-semibold tracking-[-0.03em]">There’s nothing at this address.</h1>
      <Link href="/" className="press inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-accent-ink no-underline">
        Back to the home page
      </Link>
    </Container>
  );
}
