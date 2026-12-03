import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryButtons } from "@/components/contact/InquiryButtons";
import { JsonLd } from "@/components/ui/JsonLd";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProblemSolutionOutcome } from "@/components/services/ProblemSolutionOutcome";
import { services } from "@/content/services";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing, Web Development, SEO & Automation Services",
  description:
    "Digital marketing, website development, SEO and website management, business automation and analytics, delivered by one team. See the problem, our solution and the business outcome for each service.",
  path: "/services",
});

const servicesLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      serviceType: service.offerings.join(", "),
      provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything your business needs to grow online, from <span className="accent-serif text-accent">one</span> team.
          </>
        }
        lead="Five connected service areas. For each one: the problem we see, how we solve it, and what it means for your business."
      >
        <InquiryButtons size="lg" />
      </PageHero>

      <nav aria-label="Jump to a service" className="sticky top-16 z-40 border-y border-line bg-paper/90 backdrop-blur-md">
        <ul className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 py-3 [scrollbar-width:none] sm:px-8 [&::-webkit-scrollbar]:hidden">
          {services.map((service) => (
            <li key={service.id} className="shrink-0">
              <a
                href={`#${service.id}`}
                className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium transition-colors hover:border-ink/40"
              >
                <service.icon className="size-4 text-accent" aria-hidden="true" />
                {service.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((service, index) => (
        <Section
          key={service.id}
          id={service.id}
          tone={index % 2 === 0 ? "paper" : "white"}
          labelledBy={`${service.id}-title`}
          className="py-16 sm:py-24"
        >
          <Reveal className="flex items-start gap-4 sm:gap-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright sm:size-14">
              <service.icon className="size-6" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">0{index + 1}</p>
              <h2 id={`${service.id}-title`} className="mt-1 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-2 max-w-2xl text-lg text-muted">{service.summary}</p>
            </div>
          </Reveal>

          <Reveal className="mt-10">
            <ProblemSolutionOutcome problem={service.problem} solution={service.solution} outcome={service.outcome} />
          </Reveal>

          <Reveal className="mt-8 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                What&rsquo;s included
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {service.offerings.map((offering) => (
                  <li
                    key={offering}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm"
                  >
                    <Check className="size-3.5 text-accent" aria-hidden="true" />
                    {offering}
                  </li>
                ))}
              </ul>
            </div>
            <InquiryButtons service={service.title} />
          </Reveal>
        </Section>
      ))}

      <CtaBanner />
      <JsonLd data={servicesLd} />
    </>
  );
}
