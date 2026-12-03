import { cn } from "@/lib/cn";

const steps = [
  { key: "problem", label: "The problem" },
  { key: "solution", label: "Our solution" },
  { key: "outcome", label: "Business outcome" },
] as const;

/** Problem → Solution → Business outcome, shown as three linked columns (stacked on mobile). */
export function ProblemSolutionOutcome({
  problem,
  solution,
  outcome,
  className,
}: {
  problem: string;
  solution: string;
  outcome: string;
  className?: string;
}) {
  const copy = { problem, solution, outcome };

  return (
    <ol className={cn("grid gap-4 md:grid-cols-3 md:gap-0", className)}>
      {steps.map((step, index) => (
        <li
          key={step.key}
          className={cn(
            "relative rounded-2xl border p-5 sm:p-6 md:rounded-none md:border-y md:border-l-0 md:border-r-0 md:first:rounded-l-2xl md:first:border-l md:last:rounded-r-2xl md:last:border-r",
            step.key === "outcome" ? "border-accent/30 bg-accent-soft" : "border-line bg-paper",
            index > 0 && "md:border-l",
          )}
        >
          <p
            className={cn(
              "flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em]",
              step.key === "outcome" ? "text-accent" : "text-muted",
            )}
          >
            <span aria-hidden="true">0{index + 1}</span>
            {step.label}
          </p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink">{copy[step.key]}</p>
        </li>
      ))}
    </ol>
  );
}
