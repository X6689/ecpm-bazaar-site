import type { Metadata } from "next";
import { ArrowRight, BarChart3, Calculator } from "lucide-react";
import { PILOT_COUNTRIES_2027 } from "@/lib/ecpm-benchmarks-2027";
import { breadcrumbSchema, datasetSchema, faqPageSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { BenchmarkIndexTable } from "../components/benchmarks/benchmark-index-table";
import { GrowthPageFrame } from "../components/growth-page-frame";
import { JsonLd } from "../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "2027 Global Mobile Ad eCPM Benchmarks by Country (50 Markets, iOS & Android)",
  "Compare directional 2027 mobile ad eCPM benchmarks across 50 countries for Rewarded Video, Interstitial, App Open, Native, and Banner ads on iOS and Android (AdMob, AppLovin MAX, Unity LevelPlay).",
  "/ecpm-benchmarks/",
  { enPath: "/ecpm-benchmarks/", zhPath: "/zh/ecpm-benchmarks/" }
);

const FAQS = [
  {
    question: "Which countries have the highest mobile ad eCPM in 2027?",
    answer:
      "The United States leads globally ($21.80 iOS / $17.22 Android rewarded video midpoint), followed by Switzerland ($18.60), Japan ($18.40), Australia ($17.20), Canada ($16.90), United Kingdom ($16.50), Norway ($16.40), and South Korea ($15.60)."
  },
  {
    question: "How much higher is iOS eCPM than Android eCPM in 2027?",
    answer:
      "Across Tier-1 Western markets, iOS rewarded and interstitial eCPMs typically run 20%–30% higher than Android. In gaming-heavy Android markets like South Korea and Japan, Android closes much of the gap (81%–84% of iOS)."
  },
  {
    question: "Why is my blended AdMob eCPM much lower than the US benchmark?",
    answer:
      "Blended account eCPM averages all countries together. If 60%–80% of your impressions come from Tier-3 markets like India ($1.60–$2.35 RV) or Indonesia, your global blended eCPM will look low even if your US traffic earns $20+."
  }
];

export default function EcpmBenchmarksIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          datasetSchema({
            name: "2027 Global Mobile Ad eCPM Benchmark Index (50 Countries)",
            description:
              "Directional 2027 mobile advertising eCPM benchmarks across 50 countries, iOS and Android, 5 ad formats (Rewarded Video, Interstitial, App Open, Native, Banner), and Q1/Q4 seasonal shifts.",
            path: "/ecpm-benchmarks/",
            spatialCoverage: "Global (50 Countries)"
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "2027 eCPM Benchmarks", path: "/ecpm-benchmarks/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/ecpm-benchmarks/"
        zhHref="/zh/ecpm-benchmarks/"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "2027 eCPM Benchmarks" }]}
        source="benchmarks-index"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <BarChart3 size={14} aria-hidden="true" />
            2027 Global Dataset · 50 Countries × 5 Formats × iOS &amp; Android
          </p>
          <h1>2027 Global Mobile Ad eCPM Benchmarks by Country</h1>
          <p className="growth-hero-lede">
            Directional 2027 mobile ad eCPM midpoints across Google AdMob, AppLovin MAX, Unity LevelPlay, and TopOn
            mediation stacks. Filter by tier, switch iOS vs Android, sort by any ad format, or open a country deep dive
            for Q1/Q4 seasonal curves and a pre-filled revenue calculator.
          </p>
          <div className="growth-meta-strip">
            <span className="growth-meta-pill">US iOS Rewarded Mid: $21.80</span>
            <span className="growth-meta-pill">JP iOS Rewarded Mid: $18.40</span>
            <span className="growth-meta-pill">IN Android Rewarded Mid: $1.60</span>
            <span className="growth-meta-pill">Updated: Dec 2026 for Q1 2027 Planning</span>
          </div>
        </header>

        <BenchmarkIndexTable lang="en" />

        <section aria-labelledby="pilot-countries-h">
          <h2 id="pilot-countries-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            15 Priority Country Deep-Dive Reports (With Pre-Filled Calculators)
          </h2>
          <div className="growth-card-grid">
            {PILOT_COUNTRIES_2027.map((c) => (
              <article className="growth-card" key={c.slug}>
                <span className={`tier-badge ${c.tier === "Tier 1" ? "tier-1" : c.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {c.code} · {c.tier} · {c.usIndexPct}% of US
                </span>
                <h3>{c.nameEn} 2027 eCPM Benchmarks</h3>
                <p>
                  Rewarded: iOS <strong>${c.ios.rewarded.mid.toFixed(2)}</strong> / Android{" "}
                  <strong>${c.android.rewarded.mid.toFixed(2)}</strong> · Interstitial iOS{" "}
                  <strong>${c.ios.interstitial.mid.toFixed(2)}</strong> · Jan Q1 shift {c.q1DropPct}%.
                </p>
                <a className="growth-card-link" href={`/ecpm-benchmarks/${c.slug}/`}>
                  Open {c.nameEn} 2027 report
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="prose-panel">
          <h2>Methodology &amp; How to Use 2027 Benchmarks Safely</h2>
          <p>
            eCPM varies materially by app genre (casual games vs utilities), mediation bidding depth, ad fatigue
            (impressions per DAU), and CMP/ATT opt-in rates. These directional 2027 ranges synthesize multi-network
            market medians across AdMob, AppLovin MAX, Unity LevelPlay, and TopOn so small studios can spot when a
            country is severely under-monetizing — or confirm a normal{" "}
            <a href="/learn/january-ecpm-drop-2027/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              January Q1 seasonal drop
            </a>
            .
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a className="growth-btn growth-btn-primary" href="/tools/ecpm-calculator/">
              <Calculator size={16} aria-hidden="true" />
              Forecast Revenue in 2027 eCPM Calculator
            </a>
            <a className="growth-btn" href="/tools/revenue-drop-decomposer/">
              Decompose an eCPM Drop in 3 Seconds
            </a>
          </div>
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
