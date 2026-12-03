/**
 * Central site configuration.
 *
 * Replace the placeholder values below (or set the matching NEXT_PUBLIC_*
 * environment variables, see .env.example). Everything on the site that needs
 * your brand name, contact details or booking link reads from this file.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "apbusinessspot@gmail.com";
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919766995624").replace(/\D/g, "");
const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || undefined;

export const siteConfig = {
  /** Agency name, shown in the navbar, footer, metadata and structured data. */
  name: "AP Business Spot",
  tagline: "Build. Optimize. Grow.",
  /** Shown in the footer copyright line. Update when you launch. */
  copyrightYear: 2026,
  defaultTitle: "Digital Marketing, Web Development & Automation Agency",
  description:
    "We build websites, digital systems and growth strategies that help businesses attract customers, improve operations and scale: digital marketing, web development, SEO, automation and analytics from one team.",
  url: siteUrl,
  email,
  whatsapp: {
    number: whatsappNumber,
    href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hi! I'd like to discuss a project.")}`,
  },
  /** Optional scheduling link (Cal.com, Calendly...). Falls back to the contact page. */
  bookingUrl,
  /** Add social profiles here, e.g. { label: "LinkedIn", href: "https://..." } */
  social: [] as { label: string; href: string }[],
} as const;

/** Where the main call-to-action buttons point. */
export const ctaLinks = {
  book: bookingUrl ?? "/contact",
  contact: "/contact",
  services: "/services",
} as const;
