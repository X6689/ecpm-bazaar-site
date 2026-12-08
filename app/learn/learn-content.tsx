"use client";

import { ArrowRight, BookOpenCheck } from "lucide-react";
import { useLanguagePreference } from "@/lib/language";
import { seoGuides } from "@/lib/seo-pages";
import { AndroidAppBanner } from "../components/android-app-banner";
import { TopicGlyph } from "../components/diagnosis-visuals";
import { ProductNav } from "../components/product-nav";
import { SiteFooter } from "../site-footer";

type Topic = "Revenue" | "Traffic" | "Fill" | "GEO" | "Placement" | "Source" | "Pricing" | "Timing";

const categories = [
  {
    title: "2027 Q1 Seasonality & Urgent Drops",
    description: "Separate January advertiser budget resets and policy limits from genuine SDK or waterfall failures.",
    slugs: ["january-ecpm-drop-2027", "admob-ad-serving-limit-recovery", "why-did-my-admob-revenue-drop"]
  },
  {
    title: "Multi-Platform Mediation Guides (MAX, LevelPlay, TopOn)",
    description: "Dedicated troubleshooting playbooks for AppLovin MAX, Unity LevelPlay (ironSource), and TopOn stacks.",
    slugs: ["applovin-max-ecpm-dropped", "applovin-max-bidding-vs-waterfall", "unity-levelplay-fill-rate-drop", "topon-ecpm-fill-rate-diagnosis"]
  },
  {
    title: "Match Rate, Show Rate & Consent (GDPR / CMP)",
    description: "Keep matching, filling, showing, and EEA consent distinct while locating the affected request segment.",
    slugs: ["admob-match-rate-dropped", "admob-show-rate-dropped", "admob-gdpr-cmp-ecpm-drop", "rewarded-ads-fill-rate-dropped"]
  },
  {
    title: "eCPM, Country Mix & Price Floors",
    description: "Separate demand movement from shifts in country share, format mix, and overly aggressive eCPM floors.",
    slugs: ["admob-ecpm-dropped-impressions-stable", "country-mix-blended-ecpm", "revenue-dropped-after-changing-price-floors"]
  },
  {
    title: "Traffic, Timing & Mediation Rollouts",
    description: "Trace DAU, live events, adapter updates, single ad sources, and full mobile game diagnostic checklists.",
    slugs: [
      "admob-revenue-drop-live-events",
      "admob-impressions-dropped-ecpm-normal",
      "fill-rate-dropped-after-mediation-update",
      "one-ad-source-stopped-filling",
      "mobile-game-ad-revenue-diagnosis-checklist"
    ]
  }
] as const;

const featuredSlugs = new Set([
  "january-ecpm-drop-2027",
  "why-did-my-admob-revenue-drop",
  "admob-match-rate-dropped",
  "applovin-max-ecpm-dropped"
]);

function topicFor(slug: string): Topic {
  if (slug.includes("match") || slug.includes("fill-rate") || slug.includes("rewarded") || slug.includes("limit") || slug.includes("show-rate")) return "Fill";
  if (slug.includes("country") || slug.includes("gdpr")) return "GEO";
  if (slug.includes("impressions")) return "Traffic";
  if (slug.includes("live-events") || slug.includes("january")) return "Timing";
  if (slug.includes("source") || slug.includes("mediation") || slug.includes("max") || slug.includes("levelplay") || slug.includes("topon")) return "Source";
  if (slug.includes("ecpm") || slug.includes("floors")) return "Pricing";
  return "Revenue";
}

function readTime(slug: string) {
  return slug.includes("checklist") ? "4 min checklist" : "6 min guide";
}

export function LearnContent() {
  const [lang, setLang] = useLanguagePreference("en");
  const guideBySlug = new Map(seoGuides.map((guide) => [guide.slug, guide]));

  return (
    <main className="bazaar-page bazaar-resource-page bazaar-learn-page" lang={lang === "zh" ? "zh-CN" : "en"}>
      <ProductNav lang={lang} setLang={setLang} backHref="/" compact enHref="/learn/" zhHref="/zh/learn/" />
      <section className="learn-data-hero bazaar-container">
        <p className="bazaar-eyebrow">
          <BookOpenCheck size={16} aria-hidden="true" />
          18 Diagnostic Playbooks · 2027 Edition
        </p>
        <h1>AdMob, AppLovin MAX, LevelPlay &amp; TopOn Revenue Diagnosis Guides</h1>
        <p>
          Start with the metric that moved first. Revenue is the result; requests, match rate, show rate, weighted eCPM,
          country mix, consent, ad-source health, and seasonality are the drivers. Each guide pairs an actionable decision
          table with our free browser-local calculators and 2027 50-country eCPM benchmarks.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
          <a className="bazaar-button bazaar-button-primary" href="/tools/revenue-drop-decomposer/">
            Open 3-Second Drop Decomposer
          </a>
          <a className="bazaar-button bazaar-button-secondary" href="/ecpm-benchmarks/">
            2027 Global eCPM Index
          </a>
        </div>
      </section>

      <section className="learn-content-shell">
        {categories.map((category) => (
          <section
            className="learn-guide-category"
            aria-labelledby={`category-${category.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
            key={category.title}
          >
            <div className="learn-category-heading">
              <h2 id={`category-${category.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{category.title}</h2>
              <p>{category.description}</p>
            </div>
            <div className="learn-signal-grid">
              {category.slugs
                .map((slug) => guideBySlug.get(slug))
                .filter((guide): guide is (typeof seoGuides)[number] => Boolean(guide))
                .map((guide) => {
                  const topic = topicFor(guide.slug);
                  const featured = featuredSlugs.has(guide.slug);
                  return (
                    <article
                      className={`learn-signal-card learn-topic-${topic.toLowerCase()}${featured ? " is-featured" : ""}`}
                      key={guide.slug}
                    >
                      <div className="learn-card-visual">
                        <TopicGlyph topic={topic} />
                        <span>{topic}</span>
                      </div>
                      <div className="learn-card-meta">
                        <span>{featured ? "Priority 2027 guide" : guide.eyebrow}</span>
                        <span>{readTime(guide.slug)}</span>
                      </div>
                      <h3>{guide.title}</h3>
                      <p>{guide.description}</p>
                      <div className="learn-card-signal">
                        <span>Key signal</span>
                        <strong>{guide.checks[0]}</strong>
                      </div>
                      <a href={`/learn/${guide.slug}/`}>
                        Read guide <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}

        <div style={{ marginTop: 28 }}>
          <AndroidAppBanner lang={lang} source="learn-hub" compact />
        </div>
      </section>
      <SiteFooter lang={lang} />
    </main>
  );
}
