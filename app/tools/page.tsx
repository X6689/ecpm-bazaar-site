import type { Metadata } from "next";
import { ArrowRight, BarChart3, Calculator, FileCheck2, Play, Sliders, Sparkles } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../components/growth-page-frame";
import { JsonLd } from "../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "Free Mobile Ad Monetization Tools & Calculators (2027)",
  "Six browser-local mobile ad monetization tools: Zero-CSV 4-Factor Drop Decomposer, 2027 eCPM & Revenue Calculator, ARPDAU & LTV Calculator, eCPM Floor Simulator, app-ads.txt Validator, and CSV Diagnoser.",
  "/tools/",
  { enPath: "/tools/", zhPath: "/zh/tools/" }
);

const TOOLS = [
  {
    tag: "Instant Drop Attribution",
    title: "Zero-CSV 4-Factor Ad Revenue Drop Decomposer",
    text: "Enter Requests, Matched Requests, Impressions, and Revenue for any two periods to isolate the exact dollar impact of traffic, match rate, show rate, and weighted eCPM.",
    href: "/tools/revenue-drop-decomposer/",
    cta: "Open Drop Decomposer",
    icon: Sparkles
  },
  {
    tag: "2027 Revenue Forecast",
    title: "2027 Mobile Ad eCPM & Revenue Calculator",
    text: "Forecast daily, monthly, and yearly ad revenue plus Q1/Q4 seasonal swing using 50-country 2027 iOS and Android eCPM benchmarks across 5 ad formats.",
    href: "/tools/ecpm-calculator/",
    cta: "Open eCPM Calculator",
    icon: Calculator
  },
  {
    tag: "Price Floor Modeling",
    title: "eCPM Floor vs. Fill Rate Trade-Off Simulator",
    text: "Calculate exact break-even match rate and net monthly revenue impact before raising manual floors on AdMob, AppLovin MAX, or Unity LevelPlay.",
    href: "/tools/ecpm-floor-simulator/",
    cta: "Simulate Floor Impact",
    icon: Sliders
  },
  {
    tag: "IAB 1.0 Compliance",
    title: "Free app-ads.txt Validator & Generator",
    text: "Audit your app-ads.txt syntax locally for field counts, duplicates, and Google/AppLovin/Unity/Meta TAG IDs — or generate a clean file in one click.",
    href: "/tools/app-ads-txt-validator/",
    cta: "Validate app-ads.txt",
    icon: FileCheck2
  },
  {
    tag: "Hybrid Game Economy",
    title: "Mobile Game ARPDAU & Hybrid (IAA + IAP) LTV Calculator",
    text: "Combine Ad ARPDAU and IAP ARPDAU to compute Day-30 / Day-90 LTV, D90 ROAS, and UA CPI payback days.",
    href: "/tools/arpdau-calculator/",
    cta: "Open ARPDAU Calculator",
    icon: BarChart3
  },
  {
    tag: "Deep 7-Signal CSV",
    title: "Browser-Only CSV Revenue Drop Diagnoser",
    text: "Upload anonymized CSV reports from AdMob, AppLovin MAX, Unity LevelPlay, or TopOn to separate country mix, placement, ad source, and timing shifts.",
    href: "/demo/",
    cta: "Launch CSV Diagnoser",
    icon: Play
  }
];

export default function ToolsHubPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Bazaar Free Mobile Ad Monetization Toolkit",
            description:
              "Browser-local calculators, simulators, validators, and CSV diagnostics for mobile app and game ad monetization.",
            path: "/tools/",
            featureList: TOOLS.map((t) => t.title)
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/tools/"
        zhHref="/zh/tools/"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Free Tools" }]}
        source="tools-hub"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Calculator size={14} aria-hidden="true" />
            6 Free Browser-Local Utilities · 2027 Edition
          </p>
          <h1>Free Mobile Ad Monetization Tools &amp; Calculators</h1>
          <p className="growth-hero-lede">
            Every tool below runs 100% locally in your browser with zero account logins, zero API keys, and zero data
            uploads — built for indie game and app studios using Google AdMob, AppLovin MAX, Unity LevelPlay, and TopOn.
          </p>
        </header>

        <section aria-label="All monetization tools" className="growth-card-grid">
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <article className="growth-card" key={tool.href}>
                <span className="growth-card-tag">{tool.tag}</span>
                <h3>{tool.title}</h3>
                <p>{tool.text}</p>
                <a className="growth-card-link" href={tool.href}>
                  <Icon size={15} aria-hidden="true" />
                  {tool.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </section>

        <section className="prose-panel">
          <h2>Pair these calculators with 2027 country benchmarks</h2>
          <p>
            Need realistic eCPM baselines before running a forecast or checking whether your January Q1 dip is normal?
            Browse our{" "}
            <a href="/ecpm-benchmarks/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              2027 Global Mobile Ad eCPM Index (50 Countries × 5 Formats)
            </a>{" "}
            or read our{" "}
            <a href="/learn/january-ecpm-drop-2027/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              January 2027 eCPM Drop Troubleshooting Guide
            </a>
            .
          </p>
        </section>
      </GrowthPageFrame>
    </>
  );
}
