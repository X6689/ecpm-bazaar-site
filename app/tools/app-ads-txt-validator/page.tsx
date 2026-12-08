import type { Metadata } from "next";
import { FileCheck2 } from "lucide-react";
import { breadcrumbSchema, faqPageSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { AppAdsTxtValidatorWidget } from "../../components/tools/app-ads-txt-validator-widget";

export const metadata: Metadata = pageMetadata(
  "Free app-ads.txt Validator & Generator (AdMob, MAX, Unity, Meta)",
  "Validate your mobile app's app-ads.txt file locally against IAB 1.0 specs. Catch field errors, duplicates, and missing Google TAG IDs, or generate a clean template in one click.",
  "/tools/app-ads-txt-validator/",
  { enPath: "/tools/app-ads-txt-validator/", zhPath: "/zh/tools/app-ads-txt-validator/" }
);

const FAQS = [
  {
    question: "Where must app-ads.txt be hosted for AdMob and AppLovin MAX to verify it?",
    answer:
      "Host app-ads.txt at the root of the exact developer website domain listed in your Google Play Console and App Store Connect store listings (e.g., https://yourdomain.com/app-ads.txt), served over HTTPS with HTTP 200 status and text/plain content type."
  },
  {
    question: "Can a broken app-ads.txt cause my AdMob match rate and eCPM to drop?",
    answer:
      "Yes. Major DSPs and programmatic buyers filter out unverified inventory when app-ads.txt is missing, returns 404/403, or contains malformed lines — causing silent drops in match rate and Tier-1 brand bids."
  },
  {
    question: "What is Google AdMob's official TAG Certification Authority ID?",
    answer:
      "Google's official TAG ID is f08c47fec0942fa0. Every google.com line in app-ads.txt should follow the format: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0."
  }
];

export default function AppAdsTxtValidatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "Free app-ads.txt Validator & Generator",
            description:
              "Browser-local IAB Tech Lab app-ads.txt syntax validator and multi-network template generator for AdMob, AppLovin MAX, Unity LevelPlay, Meta, Liftoff, Mintegral, and Pangle.",
            path: "/tools/app-ads-txt-validator/",
            featureList: [
              "Line-by-line IAB 1.0 syntax & domain verification",
              "Google AdMob TAG ID (f08c47fec0942fa0) and duplicate detection",
              "One-click template generator for 8 major mobile ad networks"
            ]
          }),
          faqPageSchema(FAQS),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "app-ads.txt Validator & Generator", path: "/tools/app-ads-txt-validator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref="/tools/app-ads-txt-validator/"
        zhHref="/zh/tools/app-ads-txt-validator/"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Tools", href: "/tools/" },
          { label: "app-ads.txt Validator" }
        ]}
        source="tool-app-ads-txt"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <FileCheck2 size={14} aria-hidden="true" />
            IAB 1.0 Authorized Sellers for Apps
          </p>
          <h1>Free app-ads.txt Validator &amp; Generator</h1>
          <p className="growth-hero-lede">
            A single syntax typo or missing mediation bidder line in <code>app-ads.txt</code> can silently slash your
            AdMob, AppLovin MAX, and Unity LevelPlay match rate. Validate every line locally or generate a clean file
            below.
          </p>
        </header>

        <AppAdsTxtValidatorWidget lang="en" />

        <section className="prose-panel">
          <h2>5-Point app-ads.txt Verification Checklist</h2>
          <ol>
            <li>
              Confirm your developer website URL in Google Play Console &amp; App Store Connect matches the exact root
              domain hosting <code>/app-ads.txt</code>.
            </li>
            <li>Ensure crawlers receive HTTP 200 (not 404, 403 WAF block, or an HTML soft-404 page).</li>
            <li>
              Include <code>DIRECT</code> lines for every SDK bidder (AdMob, AppLovin, Unity, ironSource, Meta, Liftoff,
              Mintegral, Pangle) plus any authorized <code>RESELLER</code> lines requested by your mediation platform.
            </li>
            <li>Verify Google lines include TAG ID <code>f08c47fec0942fa0</code>.</li>
            <li>
              If match rate is still low after verifying <code>app-ads.txt</code>, run our{" "}
              <a href="/learn/admob-match-rate-dropped/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                AdMob Match Rate Drop Checklist
              </a>{" "}
              or check{" "}
              <a href="/learn/admob-ad-serving-limit-recovery/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                AdMob Ad Serving Limits
              </a>
              .
            </li>
          </ol>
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
