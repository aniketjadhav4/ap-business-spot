import type { Metadata } from "next";
import { PageHero, Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { solutions } from "@/content/solutions";
import { getService } from "@/content/services";
import { InquiryButtons } from "@/components/contact/InquiryButtons";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Business Solutions: Lead Generation, Websites, Automation & Analytics",
  description:
    "Start with the problem. Need more leads, a better website, higher conversion, less manual work or clearer business data? Find your problem and the service that solves it.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={
          <>
            Find your problem. We will show you the <span className="accent-serif text-accent">way out.</span>
          </>
        }
        lead="You do not need to know the technology. Tell us what is going wrong in your business, and we will match it to the right solution."
      />

      <section aria-label="Solutions by business problem" className="pb-8">
        <Container>
          <ul className="divide-y divide-line border-y border-line">
            {solutions.map((solution, index) => (
              <Reveal
                as="li"
                key={solution.id}
                className="grid gap-6 py-10 sm:py-12 lg:grid-cols-[1.1fr_1.4fr] lg:gap-16"
              >
                <div className="flex items-start gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright">
                    <solution.icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-accent">0{index + 1}</p>
                    <h2 className="mt-1 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
                      &ldquo;{solution.problem}&rdquo;
                    </h2>
                  </div>
                </div>

                <div>
                  <p className="text-lg leading-relaxed text-muted">{solution.detail}</p>
                  <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                    <InquiryButtons service={getService(solution.serviceId)?.title ?? solution.serviceLabel} />
                    <TextLink href={`/services#${solution.serviceId}`}>Related service: {solution.serviceLabel}</TextLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner
        title={
          <>
            Not sure which one is <span className="accent-serif text-accent-bright">yours?</span>
          </>
        }
        lead="Most businesses have more than one. Book a free consultation and we will help you work out where to start."
      />
    </>
  );
}
