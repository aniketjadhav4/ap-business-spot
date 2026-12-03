import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetaInput = {
  /** Page title. The root layout template appends the site name. */
  title: string;
  description: string;
  /** Path starting with "/", used for the canonical URL and Open Graph URL. */
  path: string;
};

const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name };

/** Builds consistent per-page metadata (title, description, canonical, Open Graph, Twitter). */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "en_US",
      title: `${title} | ${siteConfig.name}`,
      description,
      url: path,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [shareImage.url],
    },
  };
}

/** Absolute URL for a site path. */
export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path}`;
}

/** schema.org FAQPage structured data for a list of questions. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
