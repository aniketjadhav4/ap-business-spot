import { BarChart3, ChevronRight, Globe, Megaphone, RefreshCw, Workflow } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryButtons } from "@/components/contact/InquiryButtons";

const loop = [
  { icon: Megaphone, title: "Attract", text: "Marketing and SEO bring the right people in." },
  { icon: Globe, title: "Convert", text: "A fast, clear website turns visitors into enquiries." },
  { icon: Workflow, title: "Follow up", text: "CRM and automation make sure no lead is forgotten." },
  { icon: BarChart3, title: "Measure", text: "Dashboards show what is working and what is not." },
];

const capabilities = [
  "Websites & web apps",
  "SEO",
  "Lead generation",
  "CRM",
  "Automation",
  "AI workflows",
  "Analytics & dashboards",
];

/** Explains how the services reinforce each other as a loop. Pure CSS/HTML, no images. */
export function TechSystem() {
  return (
    <Section tone="deep" labelledBy="system-title">
      <SectionHeading
        id="system-title"
        eyebrow="Growth & technology"
        title={
          <>
            Growth is a loop, <span className="accent-serif text-accent">not</span> a one-off project.
          </>
        }
        lead="Each part of the system feeds the next. What you learn from your data goes straight back into your marketing, website and automation."
      />

      <Reveal className="mt-12 rounded-3xl bg-ink p-5 text-white shadow-float sm:p-8">
        <ol className="grid gap-3 lg:grid-cols-4 lg:gap-0">
          {loop.map((item, index) => (
            <li key={item.title} className="relative flex lg:block">
              <div className="flex-1 rounded-2xl border border-white/10 bg-ink-soft p-5 lg:mx-1.5">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-lg bg-white/10 text-accent-bright">
                    <item.icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-white/40">0{index + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/65">{item.text}</p>
              </div>
              {index < loop.length - 1 && (
                <ChevronRight
                  className="absolute -right-2.5 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-accent-bright lg:block"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-3 flex items-center gap-3 rounded-2xl border border-dashed border-accent-bright/40 px-5 py-4 text-sm text-white/80 lg:mx-1.5 lg:mt-4">
          <RefreshCw className="size-4 shrink-0 text-accent-bright" aria-hidden="true" />
          <p>Insights flow back into every step, so the system keeps improving after launch.</p>
        </div>
      </Reveal>

      <Reveal className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
          {capabilities.map((item) => (
            <li key={item} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">
              {item}
            </li>
          ))}
        </ul>
        <InquiryButtons className="self-start lg:self-auto" />
      </Reveal>
    </Section>
  );
}
