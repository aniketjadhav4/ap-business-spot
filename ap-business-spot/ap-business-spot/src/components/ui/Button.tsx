import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "accent" | "outline-dark";
type Size = "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-200 active:scale-[0.98]";

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[15px] sm:px-7 sm:text-base",
};

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-accent",
  secondary: "border border-ink/15 bg-white/70 text-ink hover:border-ink/40 hover:bg-white",
  accent: "bg-accent-bright text-ink hover:bg-white",
  "outline-dark": "border border-white/25 text-white hover:border-white/60 hover:bg-white/10",
};

/** Class names for button styling, for use on a real <button> (e.g. form submit). */
export function buttonClasses(variant: Variant = "primary", size: Size = "lg", className?: string): string {
  return cn(base, sizes[size], variants[variant], className);
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow icon. */
  arrow?: boolean;
  className?: string;
};

/** A link styled as a button. Handles internal routes, external URLs, mailto: and tel:. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  arrow = false,
  className,
}: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isWeb = /^https?:\/\//i.test(href);
  const isOther = /^(mailto:|tel:)/i.test(href);

  if (isWeb || isOther) {
    return (
      <a
        href={href}
        className={classes}
        {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
        {arrow && (
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        )}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

/** Small inline text link with an arrow, for card footers. */
export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
