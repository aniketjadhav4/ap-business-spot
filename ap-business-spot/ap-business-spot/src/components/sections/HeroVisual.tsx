import { ArrowRight, CheckCircle2, Sparkles, TrendingUp } from "lucide-react";
import type { CSSProperties } from "react";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const sources = [
  { label: "Search", width: "78%" },
  { label: "Social", width: "54%" },
  { label: "Referrals", width: "38%" },
];

const flow = ["New enquiry", "Added to CRM", "Follow-up sent"];

/**
 * Decorative illustration of the "growth system": analytics, lead sources and automation.
 * Shows no figures on purpose: it is a picture of the idea, not a claim about results.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-36 pt-9 sm:pb-36" aria-hidden="true">
      {/* Main analytics card */}
      <div className="rise rounded-2xl border border-line bg-white shadow-float" style={delay(200)}>
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
            <span className="size-2.5 rounded-full bg-line" />
          </div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">Growth overview</span>
          <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
            Illustration
          </span>
        </div>

        <div className="p-4 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs text-muted">Qualified enquiries</p>
              <p className="mt-1 text-lg font-semibold tracking-tight">Trending up</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent">
              <TrendingUp className="size-3.5" />
              Growing
            </span>
          </div>

          <svg viewBox="0 0 400 170" className="mt-4 h-auto w-full" fill="none">
            {[30, 70, 110, 150].map((y) => (
              <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="#dedcd3" strokeDasharray="3 5" />
            ))}
            <path
              d="M0 140 C40 136 60 122 90 118 S140 102 170 94 S222 98 252 72 S322 42 400 16 L400 170 L0 170 Z"
              fill="#e1f4ea"
              opacity="0.7"
            />
            <path
              className="draw"
              pathLength={1}
              d="M0 140 C40 136 60 122 90 118 S140 102 170 94 S222 98 252 72 S322 42 400 16"
              stroke="#0a7a55"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="400" cy="16" r="5" fill="#0a7a55" className="pulse-dot" />
          </svg>

          <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
            {sources.map((source) => (
              <div key={source.label} className="rounded-xl border border-line bg-paper px-3 py-3">
                <p className="text-[11px] text-muted">{source.label}</p>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-line">
                  <div className="grow-x h-full rounded-full bg-accent" style={{ width: source.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating automation card */}
      <div className="rise absolute bottom-0 left-0 w-[78%] max-w-[300px] sm:-left-8" style={delay(500)}>
        <div className="float rounded-2xl border border-white/10 bg-ink p-4 text-white shadow-float sm:p-5">
          <div className="flex items-center gap-2 text-xs text-white/60">
            <Sparkles className="size-3.5 text-accent-bright" />
            <span className="font-mono uppercase tracking-wider">Automation</span>
          </div>
          <ol className="mt-3.5 space-y-2.5">
            {flow.map((step) => (
              <li key={step} className="flex items-center gap-2.5 text-sm">
                <CheckCircle2 className="size-4 shrink-0 text-accent-bright" />
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Floating notification chip */}
      <div className="rise absolute -right-1 top-0 sm:-right-6" style={delay(650)}>
        <div className="float rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-card [animation-delay:-3s]">
          <div className="flex items-center gap-2.5">
            <span className="pulse-dot size-2 rounded-full bg-accent-bright" />
            <span className="text-xs font-medium">New lead</span>
            <ArrowRight className="size-3 text-muted" />
            <span className="text-xs text-muted">CRM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
