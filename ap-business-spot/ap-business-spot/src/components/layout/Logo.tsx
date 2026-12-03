import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

/** Simple wordmark. Swap the SVG and name (in config/site.ts) for your real logo. */
export function Logo({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn("grid size-8 place-items-center rounded-[10px]", tone === "light" ? "bg-ink" : "bg-white")}
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none">
          <path
            d="M4.5 17.5 9.5 12l3.5 3.5L19.5 8"
            stroke={tone === "light" ? "#3ddc97" : "#0a7a55"}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 7.5h4.5V12"
            stroke={tone === "light" ? "#3ddc97" : "#0a7a55"}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="whitespace-nowrap text-[17px] font-semibold tracking-tight">{siteConfig.name}</span>
    </span>
  );
}
