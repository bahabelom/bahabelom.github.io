import { person } from "@/content/profile";
import { Container } from "./Section";
import { ArrowUp, GitHub, LinkedIn } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="no-print border-t border-border py-10">
      <Container className="flex flex-col items-start justify-between gap-6 text-step--1 text-slate sm:flex-row sm:items-center">
        <p>
          © {year} {person.name}. Built with Next.js and Tailwind CSS.
        </p>
        <div className="flex items-center gap-1">
          <a
            href={person.links.github}
            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-subtle hover:text-ink"
            aria-label="GitHub"
          >
            <GitHub />
          </a>
          <a
            href={person.links.linkedin}
            className="inline-flex size-9 items-center justify-center rounded-full hover:bg-subtle hover:text-ink"
            aria-label="LinkedIn"
          >
            <LinkedIn />
          </a>
          <a
            href="#top"
            className="ml-2 inline-flex items-center gap-1 rounded-full px-3 py-2 hover:bg-subtle hover:text-ink"
          >
            <ArrowUp width={16} height={16} />
            Back to top
          </a>
        </div>
      </Container>
    </footer>
  );
}
