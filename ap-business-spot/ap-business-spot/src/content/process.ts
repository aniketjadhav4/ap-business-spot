import { Compass, Hammer, Lightbulb, Rocket, TrendingUp, type LucideIcon } from "lucide-react";

export type ProcessStep = {
  number: string;
  title: string;
  short: string;
  detail: string;
  /** What the client receives at the end of the step. */
  deliverable: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    short: "Understand the business and problem.",
    detail:
      "We learn how your business makes money, who your customers are and where things get stuck, before suggesting anything.",
    deliverable: "A clear problem statement and goals",
    icon: Compass,
  },
  {
    number: "02",
    title: "Strategy",
    short: "Define the right solution.",
    detail:
      "We choose the simplest approach that solves the problem and agree on scope, timeline and how success will be measured.",
    deliverable: "A written plan, scope and timeline",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Build",
    short: "Design and develop the system.",
    detail:
      "We design and develop in short cycles, so you see progress early and can steer along the way.",
    deliverable: "Working designs and a staging site to review",
    icon: Hammer,
  },
  {
    number: "04",
    title: "Launch",
    short: "Deploy, optimize and test.",
    detail:
      "We test across devices and browsers, set up tracking, then go live with a checklist so nothing is missed.",
    deliverable: "A tested, tracked, live system",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Grow",
    short: "SEO, marketing, analytics and continuous optimization.",
    detail:
      "After launch we keep improving: search visibility, campaigns, conversion and automation, guided by your data.",
    deliverable: "Regular reporting and an improvement roadmap",
    icon: TrendingUp,
  },
];
