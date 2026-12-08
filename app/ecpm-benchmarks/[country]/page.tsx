import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BarChart3, Globe2 } from "lucide-react";
import {
  FORMAT_LABELS,
  getCountryBenchmark,
  PILOT_COUNTRIES_2027,
  type AdFormatKey
} from "@/lib/ecpm-benchmarks-2027";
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
    `2027 ${c.nameEn} (${c.code}) mobile ad eCPM rates: Rewarded Video iOS $${c.ios.rewarded.mid.toFixed(2)} / Android $${c.android.rewarded.mid.toFixed(2)}, Interstitial, App Open, Native & Banner + Q1/Q4 seasonality & calculator.`,
    `/ecpm-benchmarks/${c.slug}/`,
    {
      enPath: `/ecpm-benchmarks/${c.slug}/`,
      zhPath: `/zh/ecpm-benchmarks/${c.slug}/`
    }
  );
}

export default function CountryBenchmarkPage({ params }: CountryPageProps) {
  const c = getCountryBenchmark(params.country);
  if (!c || !c.isPilotPage) {
    notFound();
  }

  const siblingCountries = PILOT_COUNTRIES_2027.filter((other) => other.slug !== c.slug).slice(0, 6);
  const faqs = [
    {
      question: `What is the average Rewarded Video eCPM in ${c.nameEn} in 2027?`,
      answer: `In 2027, directional Rewarded Video eCPMs in ${c.nameEn} (${c.tier}) average $${c.ios.rewarded.mid.toFixed(2)} on iOS (range $${c.ios.rewarded.low.toFixed(2)}–$${c.ios.rewarded.high.toFixed(2)}) and $${c.android.rewarded.mid.toFixed(2)} on Android (range $${c.android.rewarded.low.toFixed(2)}–$${c.android.rewarded.high.toFixed(2)}).`
    },
    {
      question: `How much does ${c.nameEn} eCPM drop in January Q1?`,
      answer: `${c.nameEn} mobile ad eCPMs typically pull back around ${c.q1DropPct}% in early January compared to December peaks, and surge roughly +${c.q4LiftPct}% during Q4 holiday auctions.`
    },
    {
      question: `How does ${c.nameEn} compare to US mobile ad eCPMs?`,
      answer: `${c.nameEn} monetizes at roughly ${c.usIndexPct}% of United States iOS rewarded eCPM levels. Always separate ${c.nameEn} from global blended averages when diagnosing revenue drops.`
    }
  ];

  return (
    <>
      <JsonLd
        data={[
          datasetSchema({
            name: `${c.nameEn} 2027 Mobile Ad eCPM Benchmarks (iOS & Android)`,
            description: `2027 directional mobile ad eCPM ranges for ${c.nameEn} across Rewarded Video, Interstitial, App Open, Native, and Banner formats.`,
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
            {c.code} · {c.tier} · {c.region} · 2027 Benchmark
          </p>
          <h1>
            {c.nameEn} Mobile Ad eCPM Benchmarks (2027): iOS vs Android
          </h1>
          <p className="growth-hero-lede">{c.notesEn}</p>
          <div className="growth-meta-strip">
            <span className="growth-meta-pill">iOS Rewarded Mid: ${c.ios.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">Android Rewarded Mid: ${c.android.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">Index vs US: {c.usIndexPct}%</span>
            <span className="growth-meta-pill">Jan Q1 Shift: {c.q1DropPct}%</span>
            <span className="growth-meta-pill">Q4 Peak Lift: +{c.q4LiftPct}%</span>
          </div>
        </header>

        {/* 5-Format Responsive Table */}
        <section aria-labelledby="format-table-caption">
          <div tabIndex={0} role="region" aria-labelledby="format-table-caption" className="benchmark-table-wrapper">
            <table className="benchmark-table">
              <caption id="format-table-caption">
                2027 {c.nameEn} ({c.code}) eCPM by Ad Format — iOS vs Android (USD per 1,000 impressions)
              </caption>
              <thead>
                <tr>
                  <th scope="col">Ad Format</th>
                  <th scope="col">iOS Midpoint</th>
                  <th scope="col">iOS Typical Range</th>
                  <th scope="col">Android Midpoint</th>
                  <th scope="col">Android Typical Range</th>
                </tr>
              </thead>
              <tbody>
                {FORMAT_KEYS.map((fk) => (
                  <tr key={fk}>
                    <th scope="row">{FORMAT_LABELS[fk].en}</th>
                    <td data-label="iOS Midpoint">
                      <strong>${c.ios[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="iOS Typical Range">
                      ${c.ios[fk].low.toFixed(2)} – ${c.ios[fk].high.toFixed(2)}
                    </td>
                    <td data-label="Android Midpoint">
                      <strong>${c.android[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="Android Typical Range">
                      ${c.android[fk].low.toFixed(2)} – ${c.android[fk].high.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Seasonality Bar */}
        <section className="prose-panel">
          <h2>{c.nameEn} 2027 Quarterly Seasonality Profile</h2>
          <div className="season-bar-grid">
            <div className="season-card">
              <span>Q1 (Jan–Mar)</span>
              <strong>{c.q1DropPct}%</strong>
              <small>Post-holiday budget reset hits Jan 1–20; recovery builds into late March.</small>
            </div>
            <div className="season-card">
              <span>Q2 (Apr–Jun)</span>
              <strong>Baseline</strong>
              <small>Stable performance UA spending; best window for clean mediation A/B tests.</small>
            </div>
            <div className="season-card">
              <span>Q3 (Jul–Sep)</span>
              <strong>+4% to +8%</strong>
              <small>Summer gaming engagement + back-to-school brand ramp in late August/September.</small>
            </div>
            <div className="season-card">
              <span>Q4 (Oct–Dec)</span>
              <strong>+{c.q4LiftPct}%</strong>
              <small>Black Friday, Cyber Monday, and December holiday budgets push peak auctions.</small>
            </div>
          </div>

          <h3>Monetization Pitfalls &amp; Diagnostic Tips Specific to {c.nameEn}</h3>
          <ul>
            {c.pitfallsEn.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* Pre-filled Interactive Calculator */}
        <section aria-labelledby="country-calc-h">
          <h2 id="country-calc-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            Estimate Your {c.nameEn} Ad Revenue (Pre-Filled 2027 Calculator)
          </h2>
          <EcpmCalculatorWidget lang="en" defaultCountrySlug={c.slug} />
        </section>

        {/* FAQ & Sibling Internal Links */}
        <section className="prose-panel">
          <h2>Frequently Asked Questions — {c.nameEn} eCPM</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <p>
                <strong>{f.question}</strong>
              </p>
              <p>{f.answer}</p>
            </div>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 6 }}>
            <a className="growth-btn growth-btn-primary" href="/tools/revenue-drop-decomposer/">
              Diagnose a {c.nameEn} Revenue Drop
            </a>
            <a className="growth-btn" href="/ecpm-benchmarks/">
              <BarChart3 size={16} aria-hidden="true" />
              Back to All 50 Countries
            </a>
          </div>
        </section>

        <section aria-labelledby="compare-other-geos">
          <h2 id="compare-other-geos" style={{ fontSize: "1.2rem", marginBottom: 12, color: "#0f172a" }}>
            Compare Other 2027 Markets
          </h2>
          <div className="growth-card-grid">
            {siblingCountries.map((other) => (
              <article className="growth-card" key={other.slug}>
                <span className={`tier-badge ${other.tier === "Tier 1" ? "tier-1" : other.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {other.code} · {other.tier}
                </span>
                <h3>{other.nameEn} 2027 eCPM</h3>
                <p>
                  Rewarded iOS ${other.ios.rewarded.mid.toFixed(2)} · Android ${other.android.rewarded.mid.toFixed(2)} ({other.usIndexPct}% of US)
                </p>
                <a className="growth-card-link" href={`/ecpm-benchmarks/${other.slug}/`}>
                  View {other.nameEn}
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
