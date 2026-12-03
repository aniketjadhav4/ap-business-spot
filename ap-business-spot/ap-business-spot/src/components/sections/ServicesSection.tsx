import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";

export function ServicesSection() {
  return (
    <Section id="services" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        eyebrow="Services"
        title={
          <>
            Five service areas. <span className="accent-serif text-accent">One</span> connected system.
          </>
        }
        lead="Pick an area to see the problem we solve, how we solve it, and what it means for your business."
      />
      <Reveal className="mt-12">
        <ServiceExplorer />
      </Reveal>
    </Section>
  );
}
