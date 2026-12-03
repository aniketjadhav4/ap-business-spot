import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { ValueStatement } from "@/components/sections/ValueStatement";
import { ProblemsGrid } from "@/components/sections/ProblemsGrid";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyWorkWithUs } from "@/components/sections/WhyWorkWithUs";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { TechSystem } from "@/components/sections/TechSystem";
import { FaqList } from "@/components/sections/FaqList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/content/faq";
import { faqJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueStatement />
      <ProblemsGrid />
      <ServicesSection />
      <WhyWorkWithUs />
      <ProcessStrip />
      <FeaturedWork />
      <TechSystem />

      <Section tone="white" id="faq" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              id="faq-title"
              eyebrow="FAQ"
              title={
                <>
                  Questions, <span className="accent-serif text-accent">answered.</span>
                </>
              }
              lead="Straight answers to what most business owners ask before getting started."
            />
            <Reveal className="mt-6 text-muted">
              Still unsure?{" "}
              <Link href="/contact" className="font-medium text-accent underline underline-offset-4">
                Ask us directly
              </Link>
              .
            </Reveal>
          </div>
          <FaqList items={faqs} />
        </div>
      </Section>

      <CtaBanner />
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
