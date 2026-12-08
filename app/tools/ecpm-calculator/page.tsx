import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { breadcrumbSchema, faqPageSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { EcpmCalculatorWidget } from "../../components/tools/ecpm-calculator-widget";

export const metadata: Metadata = pageMetadata(
  "2027 Mobile Ad eCPM & Revenue Calculator (AdMob, MAX, Unity)",
  "Calculate daily, monthly, and yearly mobile app ad revenue and ARPDAU using 50-country 2027 iOS and Android eCPM benchmarks for Rewarded Video, Interstitial, App Open, Native, and Banner ads.",
  "/tools/ecpm-calculator/",
  { enPath: "/tools/ecpm-calculator/", zhPath: "/zh/tools/ecpm-calculator/" }
);

const FAQS = [
  {
    question: "What is the formula for mobile ad revenue and eCPM?",
    answer:
      "Daily Ad Revenue = (DAU × Ad Requests per DAU × Fill Rate × eCPM) ÷ 1,000. Conversely, Blended eCPM = (Total Ad Revenue ÷ Total Impressions) × 1,000."
  },
  {
    question: "How much does 10,000 DAU earn with AdMob or AppLovin MAX in 2027?",
    answer:
      "With 10,000 US iOS DAU watching 2.5 rewarded videos per day at 88% fill rate and $21.80 US midpoint eCPM, daily revenue is roughly $479/day (~$14,388/month). In Tier-3 countries like India ($2.35 iOS / $1.60 Android), the same traffic earns roughly 8%–11% as much."
  },
  {
    question: "Why does the calculator show Q1 Low and Q4 Peak estimates?",
    answer:
      "Mobile ad spend is highly seasonal. Tier-1 eCPMs typically dip 25%–35% in January and climb 25%–35% in November–December, so single-point annual forecasts can mislead indie budgets."
  }
];

export default function EcpmCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "2027 Mobile Ad eCPM & Revenue Calculator",
            description:
              "Forecast mobile app and game ad revenue across 50 countries, iOS/Android, and 5 ad formats with 2027 seasonal estimates.",
            path: "/tools/ecpm-calculator/",
            featureList: [
              "Pre-loaded 50-country 2027 iOS & Android eCPM benchmarks",
              "Supports Rewarded, Interstitial, App Open, Native, and Banner formats",
              "Automatic Ad ARPDAU and Q1/Q4 seasonal revenue range"
            ]
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "2027 eCPM & Revenue Calculator", path: "/tools/ecpm-calculator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/tools/ecpm-calculator/"
        zhHref="/zh/tools/ecpm-calculator/"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Tools", href: "/tools/" },
          { label: "2027 eCPM Calculator" }
        ]}
        source="tool-ecpm-calc"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Calculator size={14} aria-hidden="true" />
            50-Country 2027 Data Built In
          </p>
          <h1>2027 Mobile Ad eCPM &amp; Revenue Calculator</h1>
          <p className="growth-hero-lede">
            Estimate daily, monthly, and annual AdMob, AppLovin MAX, Unity LevelPlay, or TopOn ad revenue with realistic
            2027 country benchmarks, Ad ARPDAU, and Q1/Q4 seasonal boundaries.
          </p>
        </header>

        <EcpmCalculatorWidget lang="en" />

        <section className="prose-panel">
          <h2>Mobile Ad Revenue Formula &amp; 2027 Forecasting Tips</h2>
          <p>
            <strong>Daily Revenue = (DAU × Requests per DAU × Effective Fill Rate × eCPM) ÷ 1,000</strong>. Because
            blended account eCPM shifts drastically whenever Tier-1 vs Tier-3 traffic mix changes, always forecast Tier-1
            (US, JP, UK, CA, AU, DE) and Tier-3 (IN, ID, VN, BR) cohorts separately.
          </p>
          <p>
            Want to compare all 50 countries side by side? Open the{" "}
            <a href="/ecpm-benchmarks/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              2027 Global Mobile Ad eCPM Index
            </a>
            , or combine ads with In-App Purchases inside our{" "}
            <a href="/tools/arpdau-calculator/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              Hybrid ARPDAU &amp; LTV Calculator
            </a>
            .
          </p>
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
