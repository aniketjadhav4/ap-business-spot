import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "paper" | "deep" | "white" | "dark";

const tones: Record<Tone, string> = {
  paper: "",
  deep: "bg-paper-deep",
  white: "bg-white",
  dark: "on-dark relative isolate bg-ink text-white",
};

export function Section({
  id,
  tone = "paper",
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  /** id of the heading that names this section (for assistive tech). */
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-20 sm:py-28", tones[tone], className)}
    >
      {tone === "dark" && <div className="dot-bg-dark absolute inset-0 -z-10 opacity-70" aria-hidden="true" />}
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.14em]",
        tone === "light" ? "text-accent" : "text-accent-bright",
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", tone === "light" ? "bg-accent" : "bg-accent-bright")}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("reveal max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={cn(
          "text-balance text-3xl font-semibold leading-[1.08] tracking-[-0.03em] sm:text-5xl",
          eyebrow && "mt-4",
        )}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-relaxed sm:text-lg",
            tone === "light" ? "text-muted" : "text-white/70",
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}

/** Intro block for inner pages. Renders the page's single <h1>. */
export function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip pb-14 pt-12 sm:pb-20 sm:pt-20">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <Container>
        <div className="max-w-3xl">
          <div className="rise">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1
            className="rise mt-5 text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.035em] sm:text-6xl"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            {title}
          </h1>
          <p
            className="rise mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
            style={{ "--delay": "160ms" } as React.CSSProperties}
          >
            {lead}
          </p>
          {children && (
            <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={{ "--delay": "240ms" } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
