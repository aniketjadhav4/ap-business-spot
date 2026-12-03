import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero, Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";
import { ctaLinks } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Work",
  description:
    "How we approach website, SEO, marketing and automation projects: the problem, the solution, the technology and the result.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            Every project starts with a <span className="accent-serif text-accent">problem.</span>
          </>
        }
        lead="Each case study follows the same four parts: the problem, what we built, the technology behind it and the result."
      />

      <section aria-label="Projects" className="pb-8">
        <Container>
          <Reveal className="flex items-start gap-3 rounded-xl border border-dashed border-ink/25 bg-white/60 p-4 text-sm text-muted">
            <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <p>
              The cards below show the layout only. Real projects will be added here as they are completed.
            </p>
          </Reveal>

          <ul className="mt-8 grid gap-5 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal as="li" key={project.id} delay={index * 90}>
                <ProjectCard project={project} index={index} />
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-8 flex flex-col gap-5 rounded-3xl border border-line bg-white p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div>
              <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Your project could be next.</h2>
              <p className="mt-1.5 max-w-xl text-muted">
                Tell us what you are trying to solve and we will explain how we would approach it.
              </p>
            </div>
            <ButtonLink href={ctaLinks.contact} arrow className="shrink-0">
              Let&rsquo;s Build It
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
