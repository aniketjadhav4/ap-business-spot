"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/content/navigation";
import { ctaLinks, siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape, close if the viewport becomes desktop-sized.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onMedia = () => media.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    media.addEventListener("change", onMedia);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onMedia);
    };
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-colors duration-300",
          scrolled || open
            ? "border-line bg-paper/90 backdrop-blur-md"
            : "border-transparent bg-paper/0",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="rounded-lg"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors hover:bg-ink/5 hover:text-ink",
                  isActive(item.href) ? "bg-ink/5 text-ink" : "text-muted",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <ButtonLink href={ctaLinks.book} size="md">
                Inquire Now
              </ButtonLink>
            </div>
            <div className="lg:hidden">
              <ButtonLink href={ctaLinks.book} size="md" className="h-10 px-4">
                Inquire
              </ButtonLink>
            </div>
            <button
              ref={menuButton}
              type="button"
              className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white/70 text-ink transition-colors hover:bg-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-paper px-5 pb-10 pt-4 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {mainNav.map((item, index) => (
              <Link
                key={item.href}
                ref={index === 0 ? firstLink : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between border-b border-line py-4 text-2xl font-semibold tracking-tight",
                  isActive(item.href) ? "text-accent" : "text-ink",
                )}
              >
                {item.label}
                <span
                  className="font-mono text-xs font-normal text-muted"
                  aria-hidden="true"
                >
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <ButtonLink href={ctaLinks.book} arrow className="w-full">
              Inquire Now
            </ButtonLink>
            <ButtonLink
              href={siteConfig.whatsapp.href}
              variant="secondary"
              className="w-full"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Chat on WhatsApp
            </ButtonLink>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 text-center text-sm text-muted underline-offset-4 hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
