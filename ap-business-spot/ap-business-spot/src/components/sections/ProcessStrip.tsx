import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { processSteps } from "@/content/process";
import { ctaLinks } from "@/config/site";

/** Homepage "How we work": five steps in a row on desktop, stacked on mobile. */
export function ProcessStrip() {
  return (
    <Section tone="dark" labelledBy="process-title">
      <SectionHeading
        id="process-title"
        tone="dark"
        eyebrow="How we work"
        title={
          <>
            A clear path from first call to <span className="accent-serif text-accent-bright">growth.</span>
          </>
        }
        lead="Five steps, each with a defined outcome, so you always know where the project stands and what comes next."
      />

      <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
        {processSteps.map((step, index) => (
          <Reveal as="li" key={step.number} delay={index * 90} className="relative border-t border-white/15 pt-6">
            <span className="grow-x absolute -top-px left-0 h-px w-14 bg-accent-bright" aria-hidden="true" />
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-accent-bright">{step.number}</span>
              <step.icon className="size-5 text-white/50" aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{step.short}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-14 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/process" variant="accent" arrow>
          See the full process
        </ButtonLink>
        <ButtonLink href={ctaLinks.book} variant="outline-dark">
          Inquire Now
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
