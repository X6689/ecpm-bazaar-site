import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { breadcrumbSchema, faqPageSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { QuickDropDecomposer } from "../../components/quick-drop-decomposer";

export const metadata: Metadata = pageMetadata(
  "4-Factor Ad Revenue Drop Decomposer (Zero-CSV Attribution Tool)",
  "Isolate whether your AdMob, AppLovin MAX, or Unity LevelPlay revenue drop came from Traffic, Match Rate, Show Rate, or eCPM in 3 seconds using exact LMDI attribution.",
  "/tools/revenue-drop-decomposer/",
  { enPath: "/tools/revenue-drop-decomposer/", zhPath: "/zh/tools/revenue-drop-decomposer/" }
);

const FAQS = [
  {
    question: "How does 4-factor ad revenue drop decomposition work?",
    answer:
      "Mobile ad revenue equals Requests × Match Rate × Show Rate × (eCPM / 1,000). Using Logarithmic Mean Divisia Index (LMDI) attribution, this calculator splits the exact dollar change between Period 1 and Period 2 across all four multipliers with zero unexplained residual."
  },
  {
    question: "What is the difference between Match Rate and Show Rate?",
    answer:
      "Match Rate (Matched Requests ÷ Requests) measures ad-network supply and policy/floor acceptance. Show Rate (Impressions ÷ Matched Requests) measures whether your app actually rendered the loaded ad on screen."
  },
  {
    question: "When should I upload a CSV instead of using these 4 numbers?",
    answer:
      "If the 4-factor check shows weighted eCPM dropped while traffic, match rate, and show rate stayed flat, upload anonymized CSV rows into our full CSV Diagnoser to separate country-mix dilution from a genuine Tier-1 demand drop."
  }
];

export default function RevenueDropDecomposerPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "4-Factor Ad Revenue Drop Decomposer",
            description:
              "Zero-CSV calculator that decomposes mobile ad revenue drops across Requests, Match Rate, Show Rate, and eCPM.",
            path: "/tools/revenue-drop-decomposer/",
            featureList: [
              "Exact LMDI additive dollar attribution across 4 funnel factors",
              "Built-in presets for match drops, Q1 January eCPM crashes, and show-rate bugs",
              "One-click Slack/team diagnostic summary export"
            ]
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "4-Factor Revenue Drop Decomposer", path: "/tools/revenue-drop-decomposer/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/tools/revenue-drop-decomposer/"
        zhHref="/zh/tools/revenue-drop-decomposer/"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Tools", href: "/tools/" },
          { label: "4-Factor Drop Decomposer" }
        ]}
        source="tool-drop-decomposer"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Zero-CSV Diagnostic Calculator
          </p>
          <h1>4-Factor Ad Revenue Drop Decomposer</h1>
          <p className="growth-hero-lede">
            Stop guessing whether an AdMob, AppLovin MAX, Unity LevelPlay, or TopOn revenue decline is an eCPM crash, a
            match-rate limit, or an SDK show-rate bug. Type 4 numbers per period to see exact dollar attribution in 3
            seconds.
          </p>
        </header>

        <QuickDropDecomposer lang="en" />

        <section className="prose-panel">
          <h2>How to read your decomposition output</h2>
          <ul>
            <li>
              <strong>Requests moved most:</strong> Check DAU, store rankings, live events, or gameplay trigger changes —
              leave floors and mediation untouched.
            </li>
            <li>
              <strong>Match Rate moved most:</strong> Check AdMob Policy Center limits,{" "}
              <a href="/tools/app-ads-txt-validator/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                app-ads.txt syntax
              </a>
              , EEA/UK CMP consent, or recent{" "}
              <a href="/tools/ecpm-floor-simulator/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                eCPM floor increases
              </a>
              .
            </li>
            <li>
              <strong>Show Rate moved most:</strong> Audit eager ad preloading, 60-minute cache expiry, adapter versions,
              and Android rendering crashes.
            </li>
            <li>
              <strong>Weighted eCPM moved most:</strong> Split by country to check{" "}
              <a href="/learn/country-mix-blended-ecpm/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                Tier-3 mix dilution
              </a>{" "}
              and compare against{" "}
              <a href="/learn/january-ecpm-drop-2027/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                January 2027 Q1 seasonality
              </a>
              .
            </li>
          </ul>
          <h3>Frequently Asked Questions</h3>
          {FAQS.map((f) => (
            <div key={f.question}>
              <p>
                <strong>{f.question}</strong>
              </p>
              <p>{f.answer}</p>
            </div>
          ))}
        </section>
      </GrowthPageFrame>
    </>
  );
}
