import type { Metadata } from "next";
import { BarChart3 } from "lucide-react";
import { breadcrumbSchema, faqPageSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { ArpdauCalculatorWidget } from "../../components/tools/arpdau-calculator-widget";

export const metadata: Metadata = pageMetadata(
  "Mobile Game ARPDAU & Hybrid (IAA + IAP) LTV Calculator (2027)",
  "Calculate Ad ARPDAU, IAP ARPDAU, Total ARPDAU, Day-30 / Day-90 LTV, D90 ROAS, and UA CPI payback days for mobile games and hybrid-casual apps.",
  "/tools/arpdau-calculator/"
);

const FAQS = [
  {
    question: "How do you calculate Total ARPDAU for a hybrid mobile game?",
    answer:
      "Total ARPDAU = Ad ARPDAU + IAP ARPDAU, where Ad ARPDAU = (Ad Requests/DAU × Fill Rate × eCPM) ÷ 1,000 and IAP ARPDAU = Daily Payer Rate × ARPPU."
  },
  {
    question: "What is a good ARPDAU for casual and hybrid-casual mobile games in 2027?",
    answer:
      "In Tier-1 markets, pure ad-monetized hyper-casual games typically see $0.06–$0.14 ARPDAU, while strong hybrid-casual puzzle and arcade games combining rewarded video with IAP commonly reach $0.18–$0.45+ ARPDAU."
  }
];

export default function ArpdauCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "Mobile Game ARPDAU & Hybrid LTV Calculator",
            description:
              "Calculate combined Ad ARPDAU, IAP ARPDAU, Day-30/90 LTV, and User Acquisition CPI payback days.",
            path: "/tools/arpdau-calculator/",
            featureList: [
              "Ad ARPDAU + IAP ARPDAU hybrid revenue modeling",
              "Day-30 and Day-90 cumulative LTV forecast",
              "UA CPI payback days and D90 ROAS indicator"
            ]
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "ARPDAU & Hybrid LTV Calculator", path: "/tools/arpdau-calculator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Tools", href: "/tools/" },
          { label: "ARPDAU & LTV Calculator" }
        ]}
        source="tool-arpdau-calc"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <BarChart3 size={14} aria-hidden="true" />
            Hybrid IAA + IAP Monetization
          </p>
          <h1>Mobile Game ARPDAU &amp; Hybrid LTV Calculator</h1>
          <p className="growth-hero-lede">
            Balance In-App Ads (IAA) and In-App Purchases (IAP) in one place. Model Total ARPDAU, Day-30/90 LTV, and
            how many active days it takes to pay back your User Acquisition CPI.
          </p>
        </header>

        <ArpdauCalculatorWidget lang="en" />

        <section className="prose-panel">
          <h2>Why ARPDAU beats eCPM for evaluating monetization changes</h2>
          <p>
            eCPM only prices individual impressions; it ignores retention, session depth, and ad fill. Raising ad
            frequency or static floors can lift eCPM on paper while depressing retention and Day-30 LTV. Always pair
            ARPDAU tracking with{" "}
            <a href="/tools/ecpm-floor-simulator/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              our eCPM Floor Trade-Off Simulator
            </a>{" "}
            and{" "}
            <a href="/ecpm-benchmarks/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              2027 Country eCPM Benchmarks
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
