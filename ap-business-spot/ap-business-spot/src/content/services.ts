import {
  Bot,
  Code2,
  LineChart,
  Megaphone,
  Search,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  /** Used as the anchor id on /services and as a link target. */
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  /** What we do, shown as a checklist. */
  offerings: string[];
  problem: string;
  solution: string;
  outcome: string;
};

export const services: Service[] = [
  {
    id: "growth-marketing",
    title: "Growth & Marketing",
    icon: Megaphone,
    summary: "Campaigns and content that bring the right customers to your door.",
    offerings: ["Digital marketing", "Lead generation", "Conversion optimization", "Social media strategy"],
    problem:
      "Marketing feels like guesswork. Money goes into posts and ads, but it is hard to say which of them produce enquiries.",
    solution:
      "We build one clear plan: who you want to reach, what to say, where to say it, and how every lead is tracked from first click to conversation.",
    outcome: "A steady flow of qualified enquiries, and a clear view of what each channel contributes.",
  },
  {
    id: "websites-development",
    title: "Websites & Development",
    icon: Code2,
    summary: "Fast, well-built websites and software that do real work for the business.",
    offerings: ["Business websites", "Landing pages", "E-commerce", "Web applications", "Custom software"],
    problem:
      "The website is outdated, slow, or hard to update, and it does little to turn visitors into customers.",
    solution:
      "We design and build around how your customers decide, with fast pages, clear messaging and tools your team can manage themselves.",
    outcome: "A site you are proud to send people to, built to convert and ready to grow with you.",
  },
  {
    id: "seo-management",
    title: "SEO & Website Management",
    icon: Search,
    summary: "Be found when customers search, and keep the site healthy afterwards.",
    offerings: ["Technical SEO", "Local SEO", "Website optimization", "Maintenance"],
    problem:
      "Customers search for what you offer and find your competitors. Meanwhile the site quietly falls behind on speed, security and updates.",
    solution:
      "We fix the technical foundations, optimize the pages that matter, strengthen your local presence and look after the site month to month.",
    outcome: "Better visibility in search, a faster and safer site, and no more worrying about upkeep.",
  },
  {
    id: "automation-ai",
    title: "Automation & AI",
    icon: Bot,
    summary: "Replace repetitive manual work with workflows that run on their own.",
    offerings: ["CRM automation", "Lead automation", "AI workflows", "Business process automation"],
    problem:
      "Your team copies data between tools, chases follow-ups by hand and answers the same questions every day.",
    solution:
      "We map your processes, then automate the repetitive parts: lead routing, follow-ups, reporting and first-line support, with people kept in the loop where judgement matters.",
    outcome: "Hours returned to your team every week, faster responses and fewer dropped leads.",
  },
  {
    id: "analytics-optimization",
    title: "Analytics & Optimization",
    icon: LineChart,
    summary: "See what is working so you can make decisions with confidence.",
    offerings: ["Business dashboards", "KPI tracking", "Customer analytics", "Sales analytics"],
    problem: "Numbers live in five different tools, and nobody is sure which ones to trust.",
    solution:
      "We connect your data sources, agree on the handful of metrics that matter and put them on one dashboard that updates itself.",
    outcome: "A single, trusted view of marketing and sales performance, and a habit of improving it.",
  },
];

export function getService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
