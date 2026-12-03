import type { Metadata } from "next";
import { PageHero, Container } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ctaLinks } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Process: From Discovery to Growth",
  description:
    "Our five-step process: discover, strategy, build, launch and grow. A clear path for website development, SEO, marketing and automation projects.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title={
          <>
            A clear path from first call to <span className="accent-serif text-accent">growth.</span>
          </>
        }
        lead="Five steps, each with a defined outcome. You always know where the project stands and what happens next."
      >
        <ButtonLink href={ctaLinks.book} arrow>
          Inquire Now
        </ButtonLink>
      </PageHero>

      <section aria-label="The five steps" className="pb-8">
        <Container className="max-w-4xl">
          <ProcessTimeline />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
