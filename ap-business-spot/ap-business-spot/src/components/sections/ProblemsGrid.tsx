import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { solutions } from "@/content/solutions";

/** Homepage "Problems we solve": each card is a business problem that links to the relevant service. */
export function ProblemsGrid() {
  return (
    <Section tone="deep" labelledBy="problems-title">
      <SectionHeading
        id="problems-title"
        eyebrow="Problems we solve"
        title={
          <>
            Start with the problem, <span className="accent-serif text-accent">not</span> the technology.
          </>
        }
        lead="Most businesses come to us with a plain-language problem. Find yours below and we will show you how we would approach it."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {solutions.map((solution, index) => (
          <Reveal as="li" key={solution.id} delay={(index % 3) * 80}>
            <Link
              href={`/services#${solution.serviceId}`}
              className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-ink group-hover:text-accent-bright">
                  <solution.icon className="size-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">&ldquo;{solution.problem}&rdquo;</h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{solution.detail}</p>
              <p className="mt-5 text-sm font-medium text-accent">{solution.serviceLabel}</p>
            </Link>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-10 flex justify-center">
        <ButtonLink href="/solutions" variant="secondary" arrow>
          Explore all solutions
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
