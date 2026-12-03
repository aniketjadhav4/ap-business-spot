import { Info } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";
import { projects } from "@/content/projects";

export function FeaturedWork() {
  return (
    <Section labelledBy="work-title">
      <SectionHeading
        id="work-title"
        eyebrow="Featured work"
        title={
          <>
            How we approach <span className="accent-serif text-accent">every</span> project.
          </>
        }
        lead="Each project follows the same structure: the problem, what we built, the technology behind it and the result."
      />

      <Reveal className="mt-8 flex items-start gap-3 rounded-xl border border-dashed border-ink/25 bg-white/60 p-4 text-sm text-muted">
        <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
        <p>These cards show the layout only. Real case studies will appear here as projects are completed.</p>
      </Reveal>

      <ul className="mt-8 grid gap-5 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal as="li" key={project.id} delay={index * 90}>
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href="/work" variant="secondary" arrow>
          View all work
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
