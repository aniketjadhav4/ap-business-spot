import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Abstract preview panel. Replace with a real screenshot (next/image) once you have projects. */
function Thumb({ index }: { index: number }) {
  const layouts = [
    ["w-2/3", "w-full", "w-1/2"],
    ["w-1/2", "w-5/6", "w-2/3"],
    ["w-5/6", "w-1/2", "w-full"],
  ];
  const bars = layouts[index % layouts.length];

  return (
    <div className="dot-bg-dark relative aspect-[16/10] overflow-hidden rounded-xl bg-ink p-5 sm:p-6" aria-hidden="true">
      <div className="flex h-full flex-col rounded-lg border border-white/10 bg-ink-soft p-4">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
        </div>
        <div className="mt-5 flex flex-1 flex-col justify-center gap-2.5">
          {bars.map((width, i) => (
            <div
              key={i}
              className={cn("h-2 rounded-full", width, i === 1 ? "bg-accent-bright/80" : "bg-white/15")}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-white p-4 shadow-card sm:p-5">
      <Thumb index={index} />

      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-5 sm:px-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-muted">{project.category}</span>
          {project.placeholder && (
            <span className="rounded-full border border-dashed border-ink/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted">
              Placeholder
            </span>
          )}
        </div>

        <h3 className="mt-4 text-xl font-semibold tracking-tight">{project.title}</h3>

        <dl className="mt-5 flex-1 space-y-4 text-[15px] leading-relaxed">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Problem</dt>
            <dd className="mt-1">{project.problem}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Solution</dt>
            <dd className="mt-1">{project.solution}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Technology</dt>
            <dd className="mt-2">
              <ul className="flex flex-wrap gap-1.5">
                {project.technology.map((tech) => (
                  <li key={tech} className="rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-xs">
                    {tech}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="mt-5 rounded-xl border border-accent/25 bg-accent-soft p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Result</p>
          <p className={cn("mt-1.5 text-[15px] leading-relaxed", project.placeholder && "text-muted")}>
            {project.result}
          </p>
        </div>
      </div>
    </article>
  );
}
