import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/content/process";

/** Full vertical timeline for the Process page. */
export function ProcessTimeline() {
  return (
    <ol>
      {processSteps.map((step, index) => {
        const isLast = index === processSteps.length - 1;
        return (
          <Reveal as="li" key={step.number} className="grid grid-cols-[auto_1fr] gap-4 sm:gap-8">
            <div className="flex flex-col items-center">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright sm:size-14">
                <step.icon className="size-5 sm:size-6" aria-hidden="true" />
              </span>
              {!isLast && <span className="my-2 w-px flex-1 bg-line" aria-hidden="true" />}
            </div>

            <div className={isLast ? "" : "pb-8 sm:pb-10"}>
              <div className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-baseline gap-4">
                  <span className="accent-serif text-4xl text-accent sm:text-5xl" aria-hidden="true">
                    {step.number}
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{step.title}</h2>
                </div>
                <p className="mt-4 text-lg font-medium leading-snug">{step.short}</p>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{step.detail}</p>
                <div className="mt-6 rounded-xl border border-accent/25 bg-accent-soft px-4 py-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">You receive</p>
                  <p className="mt-1 text-[15px]">{step.deliverable}</p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
