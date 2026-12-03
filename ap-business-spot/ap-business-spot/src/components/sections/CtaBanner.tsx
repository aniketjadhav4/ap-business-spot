import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryButtons } from "@/components/contact/InquiryButtons";

/** Closing call-to-action used at the bottom of most pages. */
export function CtaBanner({
  title = (
    <>
      Let&rsquo;s build the system your business <span className="accent-serif text-accent-bright">needs.</span>
    </>
  ),
  lead = "Tell us what is slowing your business down. We will talk it through, free of charge, and suggest the simplest way forward.",
}: {
  title?: ReactNode;
  lead?: ReactNode;
}) {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="cta-title">
      <Container>
        <Reveal className="on-dark relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-14 text-white sm:px-14 sm:py-20">
          <div className="dot-bg-dark absolute inset-0 -z-10" aria-hidden="true" />
          <div className="max-w-2xl">
            <h2
              id="cta-title"
              className="text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl"
            >
              {title}
            </h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-white/70 sm:text-lg">{lead}</p>
            <InquiryButtons dark size="lg" className="mt-9" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
