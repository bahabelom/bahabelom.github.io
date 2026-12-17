import { Button } from "@/components/Button";
import { Container } from "@/components/Section";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh items-center">
      <Container>
        <p className="font-mono text-step--1 text-accent-ink">404</p>
        <h1 className="mt-4 text-step-4 font-semibold text-ink">This page doesn&apos;t exist.</h1>
        <p className="mt-4 max-w-prose text-step-1 text-slate">The link may be from an older version of this site.</p>
        <Button href="/" className="mt-10">
          Back to the homepage
        </Button>
      </Container>
    </main>
  );
}
