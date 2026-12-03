export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
] as const;

export const footerNav = {
  Company: [
    { label: "About", href: "/about" },
    { label: "Our process", href: "/process" },
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Growth & Marketing", href: "/services#growth-marketing" },
    { label: "Websites & Development", href: "/services#websites-development" },
    { label: "SEO & Website Management", href: "/services#seo-management" },
    { label: "Automation & AI", href: "/services#automation-ai" },
    { label: "Analytics & Optimization", href: "/services#analytics-optimization" },
  ],
  Explore: [
    { label: "Solutions by problem", href: "/solutions" },
    { label: "Inquire about a service", href: "/contact" },
  ],
} as const;
