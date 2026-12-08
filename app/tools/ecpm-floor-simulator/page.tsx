import type { Metadata } from "next";
import { Sliders } from "lucide-react";
import { breadcrumbSchema, faqPageSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { FloorSimulatorWidget } from "../../components/tools/floor-simulator-widget";

export const metadata: Metadata = pageMetadata(
  "eCPM Floor vs. Fill Rate Trade-Off Simulator (Break-Even Calculator)",
  "Test how raising manual AdMob, AppLovin MAX, or Unity LevelPlay eCPM floors impacts match rate and net revenue. Find your exact break-even fill rate before losing money.",
  "/tools/ecpm-floor-simulator/",
  { enPath: "/tools/ecpm-floor-simulator/", zhPath: "/zh/tools/ecpm-floor-simulator/" }
);

const FAQS = [
  {
    question: "How do I calculate break-even match rate when raising an eCPM floor?",
    answer:
      "Break-Even Match Rate = Old Match Rate ÷ (1 + eCPM Lift %). For example, if a new floor lifts eCPM by +25%, match rate can fall by at most 20% relative (e.g., from 80% to 64%) before net revenue turns negative."
  },
  {
    question: "Should indie developers use static manual floors or Google-optimized / open bidding?",
    answer:
      "In 2027, open in-app bidding (AppLovin MAX, Unity LevelPlay, AdMob Bidding) or Google-optimized dynamic floors outperform static manual floors for almost all small teams — especially during January Q1 market resets."
  }
];

export default function EcpmFloorSimulatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Price Floor vs. Fill Rate Trade-Off Simulator",
            description:
              "Interactive calculator showing exact break-even match rate and monthly net revenue gain or loss when adjusting eCPM floors.",
            path: "/tools/ecpm-floor-simulator/",
            featureList: [
              "Real-time interactive eCPM lift and match-rate drop sliders",
              "Exact break-even match rate and max tolerable drop formula",
              "Instant Profitable vs Net Loss verdict"
            ]
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "eCPM Floor Simulator", path: "/tools/ecpm-floor-simulator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/tools/ecpm-floor-simulator/"
        zhHref="/zh/tools/ecpm-floor-simulator/"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Tools", href: "/tools/" },
          { label: "eCPM Floor Simulator" }
        ]}
        source="tool-floor-sim"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Sliders size={14} aria-hidden="true" />
            Break-Even Yield Modeling
          </p>
          <h1>eCPM Price Floor vs. Fill Rate Trade-Off Simulator</h1>
          <p className="growth-hero-lede">
            Raising an eCPM floor almost always makes your eCPM chart go up — while quietly cutting total revenue if
            match rate drops past the break-even line. Test the exact math here before touching AdMob or MAX floors.
          </p>
        </header>

        <FloorSimulatorWidget lang="en" />

        <section className="prose-panel">
          <h2>Why Revenue per 1,000 Requests (rCPM) beats headline eCPM</h2>
          <p>
            If your ad unit earns $10 eCPM at 50% fill, you make $5.00 per 1,000 requests. If a lower floor earns $8.50
            eCPM at 80% fill, you make <strong>$6.80 per 1,000 requests (+36% more cash!)</strong> despite having a
            lower eCPM. Read our full{" "}
            <a href="/learn/revenue-dropped-after-changing-price-floors/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
              Price-Floor Revenue Drop Diagnosis Guide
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
