import { googlePlayUrl, publicContactEmail } from "./site-contact";
import { siteUrl } from "./site-metadata";

export const SITE_LAST_MODIFIED = "2026-12-10";

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: "eCPM Bazaar",
    alternateName: "Xia Business Systems",
    url: absoluteUrl("/"),
    logo: absoluteUrl("/og-image.png"),
    email: publicContactEmail,
    sameAs: [
      googlePlayUrl,
      "https://github.com/X6689/ecpm-bazaar-site"
    ]
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: "eCPM Bazaar",
    url: absoluteUrl("/"),
    inLanguage: ["en", "zh-Hans"],
    publisher: { "@id": `${absoluteUrl("/")}#organization` }
  };
}

export function mobileAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "eCPM Bazaar: CSV Analyzer",
    operatingSystem: "Android",
    applicationCategory: "BusinessApplication",
    url: googlePlayUrl,
    downloadUrl: googlePlayUrl,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    author: { "@id": `${absoluteUrl("/")}#organization` },
    description:
      "Offline Android companion app for mobile app and game developers to compare two exported AdMob CSV reports and inspect eCPM, fill rate, and revenue shifts locally without account login."
  };
}

export function webApplicationSchema(input: {
  name: string;
  description: string;
  path: string;
  inLanguage?: string;
  featureList: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (Browser-based)",
    browserRequirements: "Requires JavaScript",
    inLanguage: input.inLanguage ?? "en",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD"
    },
    featureList: input.featureList,
    publisher: { "@id": `${absoluteUrl("/")}#organization` }
  };
}

export function datasetSchema(input: {
  name: string;
  description: string;
  path: string;
  spatialCoverage: string;
  temporalCoverage?: string;
  inLanguage?: string;
  keywords?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: input.inLanguage ?? "en",
    spatialCoverage: input.spatialCoverage,
    temporalCoverage: input.temporalCoverage ?? "2026-01-01/2027-12-31",
    dateModified: SITE_LAST_MODIFIED,
    isAccessibleForFree: true,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: {
      "@type": "Organization",
      "@id": `${absoluteUrl("/")}#organization`,
      name: "eCPM Bazaar",
      url: absoluteUrl("/")
    },
    keywords: input.keywords ?? [
      "mobile ad eCPM",
      "2027 eCPM benchmarks",
      "AdMob eCPM by country",
      "rewarded video eCPM",
      "interstitial eCPM",
      "mobile game monetization"
    ]
  };
}

export function techArticleSchema(input: {
  headline: string;
  description: string;
  path: string;
  inLanguage?: string;
  keywords?: string[];
  datePublished?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.path),
    inLanguage: input.inLanguage ?? "en",
    datePublished: input.datePublished ?? "2026-08-03",
    dateModified: SITE_LAST_MODIFIED,
    author: { "@id": `${absoluteUrl("/")}#organization` },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    mainEntityOfPage: absoluteUrl(input.path),
    image: absoluteUrl("/og-image.png"),
    ...(input.keywords ? { keywords: input.keywords.join(", ") } : {})
  };
}

export function howToSchema(input: {
  name: string;
  description: string;
  steps: string[];
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    step: input.steps.map((text, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: `Step ${index + 1}`,
      text
    }))
  };
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}
