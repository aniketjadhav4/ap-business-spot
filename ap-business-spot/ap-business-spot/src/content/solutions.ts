import {
  BarChart3,
  BellRing,
  FileWarning,
  MousePointerClick,
  Repeat,
  Target,
  type LucideIcon,
} from "lucide-react";

export type Solution = {
  id: string;
  /** Written the way a business owner would say it. */
  problem: string;
  detail: string;
  icon: LucideIcon;
  /** Links to the relevant section on /services. */
  serviceId: string;
  serviceLabel: string;
};

export const solutions: Solution[] = [
  {
    id: "more-leads",
    problem: "I need more leads",
    detail:
      "Too few enquiries are coming in, or they are the wrong kind. We build a lead engine across search, social and your website, with every source tracked.",
    icon: Target,
    serviceId: "growth-marketing",
    serviceLabel: "Growth & Marketing",
  },
  {
    id: "better-website",
    problem: "I need a better website",
    detail:
      "Your site looks dated, loads slowly or is hard to manage. We rebuild it to be fast, clear and easy for your team to update.",
    icon: FileWarning,
    serviceId: "websites-development",
    serviceLabel: "Websites & Development",
  },
  {
    id: "traffic-not-converting",
    problem: "My website gets traffic but doesn't convert",
    detail:
      "Visitors arrive and leave. We find where they drop off, then improve messaging, layout and calls to action to turn more of them into enquiries.",
    icon: MousePointerClick,
    serviceId: "growth-marketing",
    serviceLabel: "Conversion optimization",
  },
  {
    id: "manual-processes",
    problem: "My business processes are manual",
    detail:
      "Work depends on spreadsheets, copy-paste and reminders. We connect your tools and automate the steps that eat your team's time.",
    icon: Repeat,
    serviceId: "automation-ai",
    serviceLabel: "Automation & AI",
  },
  {
    id: "customer-follow-up",
    problem: "I need better customer follow-up",
    detail:
      "Leads go cold because follow-up is late or inconsistent. We set up a CRM and automatic follow-up so no enquiry is forgotten.",
    icon: BellRing,
    serviceId: "automation-ai",
    serviceLabel: "CRM automation",
  },
  {
    id: "business-visibility",
    problem: "I need better visibility into my business",
    detail:
      "You are running on gut feel because the data is scattered. We bring it together in dashboards that show what is working.",
    icon: BarChart3,
    serviceId: "analytics-optimization",
    serviceLabel: "Analytics & Optimization",
  },
];
