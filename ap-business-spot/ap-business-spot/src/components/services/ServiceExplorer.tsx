"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { InquiryButtons } from "@/components/contact/InquiryButtons";
import { ProblemSolutionOutcome } from "@/components/services/ProblemSolutionOutcome";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

/** Interactive tabs: pick a service area to see its problem → solution → outcome. */
export function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const service = services[active] ?? services[0];
  const Icon = service.icon;

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = services.length - 1;
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
      <div
        role="tablist"
        aria-label="Service areas"
        className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {services.map((item, index) => {
          const selected = index === active;
          const TabIcon = item.icon;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabs.current[index] = el;
              }}
              id={`service-tab-${item.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="service-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "group flex shrink-0 snap-start items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 lg:shrink lg:items-start lg:gap-4 lg:p-5",
                selected
                  ? "border-ink bg-ink text-white shadow-card"
                  : "border-line bg-white text-ink hover:border-ink/30",
              )}
            >
              <span
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-lg transition-colors lg:size-10",
                  selected ? "bg-white/10 text-accent-bright" : "bg-accent-soft text-accent",
                )}
              >
                <TabIcon className="size-[18px]" aria-hidden="true" />
              </span>
              <span>
                <span className="block whitespace-nowrap text-[15px] font-semibold tracking-tight lg:whitespace-normal">
                  {item.title}
                </span>
                <span
                  className={cn(
                    "mt-1 hidden text-sm leading-snug lg:block",
                    selected ? "text-white/65" : "text-muted",
                  )}
                >
                  {item.summary}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="service-panel"
        role="tabpanel"
        aria-labelledby={`service-tab-${service.id}`}
        tabIndex={0}
        className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-9"
      >
        <div key={service.id} className="rise">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-accent-bright">
              <Icon className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{service.title}</h3>
              <p className="mt-1.5 text-muted">{service.summary}</p>
            </div>
          </div>

          <ProblemSolutionOutcome
            className="mt-8"
            problem={service.problem}
            solution={service.solution}
            outcome={service.outcome}
          />

          <h4 className="mt-8 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
            What&rsquo;s included
          </h4>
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

          <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <InquiryButtons service={service.title} />
            <TextLink href={`/services#${service.id}`}>See the full detail</TextLink>
          </div>
        </div>
      </div>
    </div>
  );
}
