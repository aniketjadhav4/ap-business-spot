import { Bot, Code2, LineChart, Megaphone, type LucideIcon } from "lucide-react";

export const pillars: { title: string; text: string; icon: LucideIcon }[] = [
  { title: "Marketing", text: "Bring the right customers to your business.", icon: Megaphone },
  { title: "Development", text: "Build the website, tools and software that convert them.", icon: Code2 },
  { title: "Analytics", text: "Show what is working, in numbers you can trust.", icon: LineChart },
  { title: "Automation", text: "Remove the manual work between all of the above.", icon: Bot },
];

export const separateVendors = [
  "One agency for the website, another for marketing",
  "A freelancer for analytics, a consultant for automation",
  "Nobody owns the whole customer journey",
  "You spend your time coordinating instead of growing",
];

export const oneTeam = [
  "A single plan across website, marketing, data and automation",
  "One point of contact who understands the whole picture",
  "Every part is built to work with the others",
  "You spend your time running the business",
];

/**
 * Working commitments shown on the About page. These are promises, not statistics:
 * edit them to match how you actually run projects.
 */
export const commitments = [
  { title: "Written scope first", text: "You see the plan, scope and timeline before any build work starts." },
  { title: "Progress you can see", text: "We share work in progress on a staging site, so there are no surprises at launch." },
  { title: "Plain-language reporting", text: "Updates explain what changed, why it matters and what we recommend next." },
  { title: "You stay in control", text: "Decisions are yours. We recommend, explain the trade-offs and then deliver." },
];
