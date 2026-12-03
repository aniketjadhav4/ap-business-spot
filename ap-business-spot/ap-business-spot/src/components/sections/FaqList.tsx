import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Faq } from "@/content/faq";

/** Accordion built on native <details>, so it works without JavaScript and is keyboard accessible. */
export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, index) => (
        <Reveal key={item.question} delay={Math.min(index, 4) * 50}>
          <details className="group rounded-2xl border border-line bg-paper transition-colors open:border-ink/25 open:bg-white hover:border-ink/25">
            <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left text-base font-semibold tracking-tight sm:px-7 sm:text-lg">
              {item.question}
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line bg-white transition-all duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-white">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-6 pr-14 text-[15px] leading-relaxed text-muted sm:px-7 sm:text-base">{item.answer}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}
