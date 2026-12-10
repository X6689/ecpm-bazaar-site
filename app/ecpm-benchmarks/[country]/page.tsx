import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BarChart3, Globe2 } from "lucide-react";
import {
  FORMAT_LABELS,
  getCountryBenchmark,
  PILOT_COUNTRIES_2027,
  type AdFormatKey
} from "@/lib/ecpm-benchmarks-2027";
import { COUNTRY_DEEP_PROFILES_2027 } from "@/lib/ecpm-country-deep-profiles";
import { breadcrumbSchema, datasetSchema, faqPageSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";
import { EcpmCalculatorWidget } from "../../components/tools/ecpm-calculator-widget";

type CountryPageProps = {
  params: {
    country: string;
  };
};

const FORMAT_KEYS: AdFormatKey[] = ["rewarded", "interstitial", "appOpen", "native", "banner"];

export function generateStaticParams() {
  return PILOT_COUNTRIES_2027.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: CountryPageProps): Metadata {
  const c = getCountryBenchmark(params.country);
  if (!c || !c.isPilotPage) return {};

  return pageMetadata(
    `${c.nameEn} Mobile Ad eCPM Benchmarks (2027): iOS vs Android (AdMob, MAX, Unity)`,
    `2027 ${c.nameEn} (${c.code}) mobile ad eCPM rates: Rewarded Video iOS $${c.ios.rewarded.mid.toFixed(2)} / Android $${c.android.rewarded.mid.toFixed(2)}, UA CPI payback, mediation mix, local seasonality & calculator.`,
    `/ecpm-benchmarks/${c.slug}/`,
    {
      enPath: `/ecpm-benchmarks/${c.slug}/`,
      zhPath: `/zh/ecpm-benchmarks/${c.slug}/`
    }
  );
}

export default function CountryBenchmarkPage({ params }: CountryPageProps) {
  const c = getCountryBenchmark(params.country);
  const profile = c ? COUNTRY_DEEP_PROFILES_2027[c.slug] : undefined;
  if (!c || !c.isPilotPage || !profile) {
    notFound();
  }

  // Pick 3 closest peer markets (same region/tier first) instead of repeating the same top-6 cards everywhere
  const siblingCountries = PILOT_COUNTRIES_2027.filter((other) => other.slug !== c.slug)
    .sort((a, b) => {
      const scoreA = (a.region === c.region ? 2 : 0) + (a.tier === c.tier ? 1 : 0);
      const scoreB = (b.region === c.region ? 2 : 0) + (b.tier === c.tier ? 1 : 0);
      return scoreB - scoreA || Math.abs(a.usIndexPct - c.usIndexPct) - Math.abs(b.usIndexPct - c.usIndexPct);
    })
    .slice(0, 3);

  const faqs = [
    ...profile.uniqueFaqEn,
    {
      question: `What is the average Rewarded Video eCPM in ${c.nameEn} in 2027?`,
      answer: `In 2027, directional Rewarded Video eCPMs in ${c.nameEn} (${c.tier}) average $${c.ios.rewarded.mid.toFixed(2)} on iOS (range $${c.ios.rewarded.low.toFixed(2)}–$${c.ios.rewarded.high.toFixed(2)}) and $${c.android.rewarded.mid.toFixed(2)} on Android (range $${c.android.rewarded.low.toFixed(2)}–$${c.android.rewarded.high.toFixed(2)}), tracking at roughly ${c.usIndexPct}% of US iOS rates.`
    }
  ];

  return (
    <>
      <JsonLd
        data={[
          datasetSchema({
            name: `${c.nameEn} 2027 Mobile Ad eCPM Benchmarks (iOS & Android)`,
            description: `2027 directional mobile ad eCPM benchmarks for ${c.nameEn} (${c.code}, ${c.tier}) covering iOS ($${c.ios.rewarded.mid.toFixed(2)} RV) and Android ($${c.android.rewarded.mid.toFixed(2)} RV), 5 ad formats, UA CPI economics, mediation stacks, and local seasonal demand cycles.`,
            path: `/ecpm-benchmarks/${c.slug}/`,
            spatialCoverage: c.nameEn
          }),
          faqPageSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "2027 eCPM Benchmarks", path: "/ecpm-benchmarks/" },
            { name: c.nameEn, path: `/ecpm-benchmarks/${c.slug}/` }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="en"
        enHref={`/ecpm-benchmarks/${c.slug}/`}
        zhHref={`/zh/ecpm-benchmarks/${c.slug}/`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "2027 eCPM Benchmarks", href: "/ecpm-benchmarks/" },
          { label: c.nameEn }
        ]}
        source={`benchmark-${c.slug}`}
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Globe2 size={14} aria-hidden="true" />
            {c.code} · {c.tier} · {c.region} · 2027 Market Intelligence
          </p>
          <h1>
            {c.nameEn} Mobile Ad eCPM Benchmarks (2027): iOS vs Android
          </h1>
          <p className="growth-hero-lede">{c.notesEn}</p>
          <div className="growth-meta-strip">
            <span className="growth-meta-pill">iOS RV Mid: ${c.ios.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">Android RV Mid: ${c.android.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">Index vs US: {c.usIndexPct}%</span>
            <span className="growth-meta-pill">iOS CPI: {profile.cpiRangeIos}</span>
            <span className="growth-meta-pill">Android CPI: {profile.cpiRangeAndroid}</span>
          </div>
        </header>

        {/* 5-Format Responsive Table */}
        <section aria-labelledby="format-table-caption">
          <div tabIndex={0} role="region" aria-labelledby="format-table-caption" className="benchmark-table-wrapper">
            <table className="benchmark-table">
              <caption id="format-table-caption">
                2027 {c.nameEn} ({c.code}) eCPM by Ad Format — iOS vs Android (USD / 1,000 impressions)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Ad Format</th>
                  <th scope="col">iOS Midpoint</th>
                  <th scope="col">iOS Range</th>
                  <th scope="col">Android Midpoint</th>
                  <th scope="col">Android Range</th>
                </tr>
              </thead>
              <tbody>
                {FORMAT_KEYS.map((fk) => (
                  <tr key={fk}>
                    <th scope="row">{FORMAT_LABELS[fk].en}</th>
                    <td data-label="iOS Midpoint">
                      <strong>${c.ios[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="iOS Range">
                      ${c.ios[fk].low.toFixed(2)} – ${c.ios[fk].high.toFixed(2)}
                    </td>
                    <td data-label="Android Midpoint">
                      <strong>${c.android[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="Android Range">
                      ${c.android[fk].low.toFixed(2)} – ${c.android[fk].high.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Country-Specific Market Structure, UA Payback & Mediation Stack */}
        <section className="prose-panel">
          <h2>{c.nameEn} Market Structure, UA CPI &amp; Mediation Stack (2027)</h2>
          <p>
            <strong>OS &amp; Device Mix:</strong> {profile.osShareEn}
          </p>
          <p>
            <strong>UA CPI vs. Ad-Revenue Payback ({profile.cpiRangeIos} iOS / {profile.cpiRangeAndroid} Android):</strong>{" "}
            {profile.paybackNoteEn}
          </p>
          <p>
            <strong>Recommended Demand Partners in {c.nameEn}:</strong> {profile.mediationStack.join(" · ")}.{" "}
            {profile.mediationStrategyEn}
          </p>
          <p>
            <strong>Privacy, Consent &amp; Store Compliance:</strong> {profile.regulationAndPrivacyEn}
          </p>
        </section>

        {/* Country-Unique Local Calendar & Pitfalls */}
        <section className="prose-panel">
          <h2>{c.nameEn} 2027 Local Demand Calendar &amp; Peak Windows</h2>
          <div className="season-bar-grid">
            {profile.localCalendarEn.map((slot) => (
              <div className="season-card" key={slot.window}>
                <span>{slot.window}</span>
                <strong>{slot.delta}</strong>
                <small>{slot.detail}</small>
              </div>
            ))}
          </div>

          <h3>3-Step {c.nameEn} Floor &amp; Auction Playbook</h3>
          <ol>
            {profile.playbookEn.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h3>Common Diagnostic Pitfalls in {c.nameEn}</h3>
          <ul>
            {c.pitfallsEn.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* Country-Locked Interactive Estimator (Zero 50-Country Dropdown Bloat) */}
        <section aria-labelledby="country-calc-h">
          <h2 id="country-calc-h" style={{ fontSize: "1.3rem", marginBottom: 14, color: "#0f172a" }}>
            {c.nameEn} 2027 Ad Revenue Estimator
          </h2>
          <EcpmCalculatorWidget lang="en" defaultCountrySlug={c.slug} lockedCountrySlug={c.slug} />
        </section>

        {/* Country-Specific FAQs */}
        <section className="prose-panel">
          <h2>{c.nameEn} eCPM Questions &amp; Troubleshooting</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <p>
                <strong>{f.question}</strong>
              </p>
              <p>{f.answer}</p>
            </div>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
            <a className="growth-btn growth-btn-primary" href="/tools/revenue-drop-decomposer/">
              Decompose a {c.nameEn} Revenue Drop
            </a>
            <a className="growth-btn" href="/ecpm-benchmarks/">
              <BarChart3 size={16} aria-hidden="true" />
              All 50 Countries Index
            </a>
          </div>
        </section>

        <section aria-labelledby="compare-other-geos">
          <h2 id="compare-other-geos" style={{ fontSize: "1.2rem", marginBottom: 12, color: "#0f172a" }}>
            Closest Peer Markets to {c.nameEn}
          </h2>
          <div className="growth-card-grid">
            {siblingCountries.map((other) => (
              <article className="growth-card" key={other.slug}>
                <span className={`tier-badge ${other.tier === "Tier 1" ? "tier-1" : other.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {other.code} · {other.tier}
                </span>
                <h3>{other.nameEn} 2027 eCPM</h3>
                <p>
                  iOS ${other.ios.rewarded.mid.toFixed(2)} · Android ${other.android.rewarded.mid.toFixed(2)} ({other.usIndexPct}% of US)
                </p>
                <a className="growth-card-link" href={`/ecpm-benchmarks/${other.slug}/`}>
                  Compare {other.nameEn}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
      </GrowthPageFrame>
    </>
  );
}
