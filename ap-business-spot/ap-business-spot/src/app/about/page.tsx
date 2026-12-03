import type { Metadata } from "next";
import { ArrowRight, Check, X } from "lucide-react";
import { PageHero, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { commitments, oneTeam, pillars, separateVendors } from "@/content/about";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About: A Technology & Growth Partner",
  description:
    "We combine marketing, development, analytics and automation in one team, so you do not have to coordinate separate vendors for your website, marketing and systems.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            A technology and growth partner, <span className="accent-serif text-accent">not</span> another vendor.
          </>
        }
        lead="We combine marketing, development, analytics and automation in one team, so your website, your customers and your data work together."
      />

      <Section tone="white" labelledBy="pillars-title" className="py-16 sm:py-24">
        <SectionHeading
          id="pillars-title"
          eyebrow="What we combine"
          title="Four disciplines. One accountable team."
          lead="Each one is valuable alone. Together they form a system that brings in customers, converts them and keeps improving."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, index) => (
            <Reveal
              as="li"
              key={pillar.title}
              delay={index * 80}
              className="relative rounded-2xl border border-line bg-paper p-6"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-ink text-accent-bright">
                <pillar.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{pillar.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{pillar.text}</p>
              {index < pillars.length - 1 && (
                <span
                  className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-line bg-white text-xs text-muted lg:grid"
                  aria-hidden="true"
                >
                  +
                </span>
              )}
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section labelledBy="vendors-title" className="py-16 sm:py-24">
        <SectionHeading
          id="vendors-title"
          eyebrow="Why it matters"
          title={
            <>
              Five vendors, or <span className="accent-serif text-accent">one</span> team?
            </>
          }
          lead="When a website agency, a marketing agency, an analytics freelancer and an automation consultant all work separately, the gaps between them are where leads get lost."
        />

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal className="rounded-3xl border border-line bg-white p-7 sm:p-9">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-muted">Separate vendors</h3>
            <ul className="mt-6 space-y-4">
              {separateVendors.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-muted">
                  <X className="mt-0.5 size-4 shrink-0 text-red-700" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="hidden items-center lg:flex" aria-hidden="true">
            <span className="grid size-11 place-items-center rounded-full bg-ink text-accent-bright">
              <ArrowRight className="size-5" />
            </span>
          </div>

          <Reveal delay={100} className="on-dark rounded-3xl bg-ink p-7 text-white shadow-float sm:p-9">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-accent-bright">One team</h3>
            <ul className="mt-6 space-y-4">
              {oneTeam.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-snug">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent-bright" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      <Section tone="deep" labelledBy="commitments-title" className="py-16 sm:py-24">
        <SectionHeading
          id="commitments-title"
          eyebrow="How we work with you"
          title="What you can expect from us."
          lead="Trust is earned project by project. These are the working principles behind every engagement."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {commitments.map((item, index) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(index % 2) * 90}
              className="flex gap-5 rounded-2xl border border-line bg-paper p-6 sm:p-7"
            >
              <span className="accent-serif text-3xl text-accent" aria-hidden="true">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <CtaBanner />
    </>
  );
}
