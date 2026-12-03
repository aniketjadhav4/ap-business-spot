import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "@/components/ui/CountUp";
import { processSteps } from "@/content/process";
import { services } from "@/content/services";

/**
 * The counts below are facts about how the agency is organised (service areas,
 * process steps), not performance claims, so they are safe for a new agency.
 */
const facts = [
  { value: services.length, label: "service areas, built to work together" },
  { value: processSteps.length, label: "clear steps from first call to growth" },
  { value: 1, label: "team accountable for the result" },
];

export function ValueStatement() {
  return (
    <section className="border-y border-line bg-white/50 py-16 sm:py-24" aria-label="What we do">
      <Container className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-20">
        <Reveal>
          <p className="text-balance text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-5xl">
            Your business has a problem.{" "}
            <span className="text-muted">
              We build the digital system that solves it and helps you <span className="accent-serif text-accent">grow.</span>
            </span>
          </p>
        </Reveal>

        <dl className="grid grid-cols-3 gap-4 sm:gap-6 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line">
          {facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 100} className="flex flex-col lg:flex-row lg:items-baseline lg:gap-5 lg:py-5 lg:first:pt-0 lg:last:pb-0">
              <dt className="order-2 mt-2 text-xs leading-snug text-muted sm:text-sm lg:mt-0">
                {fact.label}
              </dt>
              <dd className="order-1 text-5xl font-semibold tracking-[-0.04em] text-ink sm:text-6xl lg:min-w-[2ch]">
                <CountUp to={fact.value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
