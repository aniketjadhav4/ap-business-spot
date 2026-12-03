/**
 * PLACEHOLDER PROJECTS.
 *
 * These are clearly labelled examples of the structure only. They describe
 * kinds of projects, not real clients, and contain no results or numbers.
 *
 * To add a real project: set `placeholder: false`, then fill in every field
 * with true information. Remove the placeholders you no longer need.
 * Only publish a `result` you can back up.
 */

export type Project = {
  id: string;
  /** While true, the card shows a "Placeholder" badge. */
  placeholder: boolean;
  title: string;
  category: string;
  problem: string;
  solution: string;
  technology: string[];
  result: string;
};

export const projects: Project[] = [
  {
    id: "project-1",
    placeholder: true,
    title: "Local service business: lead generation",
    category: "Websites & SEO",
    problem: "Describe the client's problem here, in their words.",
    solution: "Describe what you built or changed to solve it.",
    technology: ["Next.js", "Local SEO", "Analytics"],
    result: "Add a real, verifiable result here once the project is complete.",
  },
  {
    id: "project-2",
    placeholder: true,
    title: "E-commerce store: conversion improvements",
    category: "E-commerce & Optimization",
    problem: "Describe the client's problem here, in their words.",
    solution: "Describe what you built or changed to solve it.",
    technology: ["Storefront", "Tracking", "A/B testing"],
    result: "Add a real, verifiable result here once the project is complete.",
  },
  {
    id: "project-3",
    placeholder: true,
    title: "Professional services firm: process automation",
    category: "Automation & AI",
    problem: "Describe the client's problem here, in their words.",
    solution: "Describe what you built or changed to solve it.",
    technology: ["CRM", "Workflow automation", "Dashboards"],
    result: "Add a real, verifiable result here once the project is complete.",
  },
];
