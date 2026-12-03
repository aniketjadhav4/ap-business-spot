import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="relative overflow-x-clip py-28 sm:py-40">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <Container className="max-w-2xl text-center">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-5 text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">
          This page <span className="accent-serif text-accent">wandered off.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          The page you are looking for does not exist or has moved. Let&rsquo;s get you back on track.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
