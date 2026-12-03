import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { ctaLinks } from "@/config/site";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const disciplines = ["Marketing", "Development", "Analytics", "Automation"];

export function Hero() {
  return (
    <section className="relative overflow-x-clip pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20" aria-labelledby="hero-title">
      <div className="grid-bg absolute inset-0 -z-10" aria-hidden="true" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p
            className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-white/70 py-1.5 pl-2 pr-4 text-xs font-medium text-muted"
            style={delay(0)}
          >
            <span className="grid size-5 place-items-center rounded-full bg-accent-soft">
              <span className="pulse-dot size-2 rounded-full bg-accent" />
            </span>
            Digital growth &amp; development partner
          </p>

          <h1
            id="hero-title"
            className="rise mt-6 text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem]"
            style={delay(80)}
          >
            <span className="block">Build.</span>
            <span className="block">Optimize.</span>
            <span className="accent-serif block text-accent">Grow.</span>
          </h1>

          <p
            className="rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
            style={delay(180)}
          >
            We build websites, digital systems and growth strategies that help businesses attract customers, improve
            operations and scale.
          </p>

          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(280)}>
            <ButtonLink href={ctaLinks.book} arrow>
              Inquire Now
            </ButtonLink>
            <ButtonLink href={ctaLinks.services} variant="secondary">
              View Our Services
            </ButtonLink>
          </div>

          <ul className="rise mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted" style={delay(360)}>
            {disciplines.map((item, index) => (
              <li key={item} className="inline-flex items-center gap-3">
                <span className="font-medium text-ink">{item}</span>
                {index < disciplines.length - 1 && (
                  <span className="text-line" aria-hidden="true">
                    +
                  </span>
                )}
              </li>
            ))}
            <li className="text-muted">&mdash; one team</li>
          </ul>
        </div>

        <HeroVisual />
      </Container>
    </section>
  );
}
