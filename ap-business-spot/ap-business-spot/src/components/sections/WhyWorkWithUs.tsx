import { ClipboardCheck, Gauge, Layers, MessagesSquare } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ctaLinks } from "@/config/site";

const reasons = [
  {
    icon: Layers,
    title: "One team, one plan",
    text: "Website, marketing, analytics and automation are planned together, so nothing falls between vendors.",
  },
  {
    icon: MessagesSquare,
    title: "Plain language",
    text: "No jargon. We explain what we are doing, why, and what it means for your business.",
  },
  {
    icon: Gauge,
    title: "Measured, not guessed",
    text: "Every project starts with a goal and a way to track it, so you can see what is working.",
  },
  {
    icon: ClipboardCheck,
    title: "Clear scope, honest estimates",
    text: "You get a written plan, scope and timeline before any build work begins.",
  },
];

export function WhyWorkWithUs() {
  return (
    <Section tone="white" labelledBy="why-title">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="why-title"
            eyebrow="Why work with us"
            title={
              <>
                A partner, <span className="accent-serif text-accent">not</span> another vendor.
              </>
            }
            lead="Growth rarely comes from a single tool. It comes from marketing, website, data and process working as one system, with one team responsible for it."
          />
          <Reveal className="mt-8">
            <ButtonLink href={ctaLinks.book} arrow>
              Inquire Now
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <Reveal
              as="li"
              key={reason.title}
              delay={(index % 2) * 90}
              className="rounded-2xl border border-line bg-paper p-6 transition-colors duration-300 hover:border-ink/25 sm:p-7"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-ink text-accent-bright">
                <reason.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{reason.title}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{reason.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
