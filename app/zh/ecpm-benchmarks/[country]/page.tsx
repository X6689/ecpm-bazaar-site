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
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";
import { EcpmCalculatorWidget } from "../../../components/tools/ecpm-calculator-widget";

type ZhCountryProps = {
  params: { country: string };
};

const FORMAT_KEYS: AdFormatKey[] = ["rewarded", "interstitial", "appOpen", "native", "banner"];

export function generateStaticParams() {
  return PILOT_COUNTRIES_2027.map((c) => ({ country: c.slug }));
}

export function generateMetadata({ params }: ZhCountryProps): Metadata {
  const c = getCountryBenchmark(params.country);
  if (!c || !c.isPilotPage) return {};

  return pageMetadata(
    `2027 ${c.nameZh} (${c.code}) 移动广告 eCPM 基准：iOS vs Android（AdMob / MAX / TopOn）`,
    `2027 年${c.nameZh}出海手游与 App eCPM 参考：激励视频 iOS $${c.ios.rewarded.mid.toFixed(2)} / Android $${c.android.rewarded.mid.toFixed(2)}，含买量 CPI 对比、聚合渠道组合、本地节日节奏与收益估算器。`,
    `/zh/ecpm-benchmarks/${c.slug}/`,
    {
      lang: "zh",
      enPath: `/ecpm-benchmarks/${c.slug}/`,
      zhPath: `/zh/ecpm-benchmarks/${c.slug}/`
    }
  );
}

export default function ZhCountryBenchmarkPage({ params }: ZhCountryProps) {
  const c = getCountryBenchmark(params.country);
  const profile = c ? COUNTRY_DEEP_PROFILES_2027[c.slug] : undefined;
  if (!c || !c.isPilotPage || !profile) notFound();

  const siblings = PILOT_COUNTRIES_2027.filter((other) => other.slug !== c.slug)
    .sort((a, b) => {
      const scoreA = (a.region === c.region ? 2 : 0) + (a.tier === c.tier ? 1 : 0);
      const scoreB = (b.region === c.region ? 2 : 0) + (b.tier === c.tier ? 1 : 0);
      return scoreB - scoreA || Math.abs(a.usIndexPct - c.usIndexPct) - Math.abs(b.usIndexPct - c.usIndexPct);
    })
    .slice(0, 3);

  const faqs = [
    ...profile.uniqueFaqZh,
    {
      question: `2027 年${c.nameZh}激励视频 eCPM 平均是多少？`,
      answer: `2027 年${c.nameZh}（${c.tier}）激励视频参考中位数为 iOS $${c.ios.rewarded.mid.toFixed(2)}（区间 $${c.ios.rewarded.low.toFixed(2)}–$${c.ios.rewarded.high.toFixed(2)}）、Android $${c.android.rewarded.mid.toFixed(2)}（区间 $${c.android.rewarded.low.toFixed(2)}–$${c.android.rewarded.high.toFixed(2)}），约为美国水平 的 ${c.usIndexPct}%。`
    }
  ];

  return (
    <>
      <JsonLd
        data={[
          datasetSchema({
            name: `2027 ${c.nameZh} 移动广告 eCPM 基准（iOS & Android）`,
            description: `2027 年${c.nameZh}（${c.nameEn}，${c.code}，${c.tier}）移动应用与手游广告 eCPM 基准数据集：覆盖 iOS 与 Android 双端、激励视频（iOS 中位 $${c.ios.rewarded.mid.toFixed(2)} / Android 中位 $${c.android.rewarded.mid.toFixed(2)}）、插屏、开屏、原生与横幅 5 大广告格式参考区间，以及买量 CPI 对比、推荐聚合栈、1 月 Q1 季节回落（${c.q1DropPct}%）与 Q4 旺季涨幅（+${c.q4LiftPct}%）。`,
            path: `/zh/ecpm-benchmarks/${c.slug}/`,
            spatialCoverage: c.nameEn,
            inLanguage: "zh-Hans"
          }),
          faqPageSchema(faqs),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "2027 全球 eCPM 基准", path: "/zh/ecpm-benchmarks/" },
            { name: c.nameZh, path: `/zh/ecpm-benchmarks/${c.slug}/` }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref={`/ecpm-benchmarks/${c.slug}/`}
        zhHref={`/zh/ecpm-benchmarks/${c.slug}/`}
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "2027 eCPM 基准", href: "/zh/ecpm-benchmarks/" },
          { label: c.nameZh }
        ]}
        source={`zh-benchmark-${c.slug}`}
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Globe2 size={14} aria-hidden="true" />
            {c.code} · {c.tier} · 2027 出海变现深度情报
          </p>
          <h1>2027 {c.nameZh}（{c.nameEn}）移动广告 eCPM 基准：iOS vs Android</h1>
          <p className="growth-hero-lede">{c.notesZh}</p>
          <div className="growth-meta-strip">
            <span className="growth-meta-pill">iOS 激励中位: ${c.ios.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">Android 激励中位: ${c.android.rewarded.mid.toFixed(2)}</span>
            <span className="growth-meta-pill">相对美国: {c.usIndexPct}%</span>
            <span className="growth-meta-pill">iOS 买量 CPI: {profile.cpiRangeIos}</span>
            <span className="growth-meta-pill">Android CPI: {profile.cpiRangeAndroid}</span>
          </div>
        </header>

        <section aria-labelledby="zh-fmt-caption">
          <div tabIndex={0} role="region" aria-labelledby="zh-fmt-caption" className="benchmark-table-wrapper">
            <table className="benchmark-table">
              <caption id="zh-fmt-caption">
                2027 {c.nameZh} ({c.code}) 五大广告格式 eCPM 参考（美元 / 千次展示）
              </caption>
              <thead>
                <tr>
                  <th scope="col">广告格式</th>
                  <th scope="col">iOS 中位数</th>
                  <th scope="col">iOS 常见区间</th>
                  <th scope="col">Android 中位数</th>
                  <th scope="col">Android 常见区间</th>
                </tr>
              </thead>
              <tbody>
                {FORMAT_KEYS.map((fk) => (
                  <tr key={fk}>
                    <th scope="row">{FORMAT_LABELS[fk].zh}</th>
                    <td data-label="iOS 中位数">
                      <strong>${c.ios[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="iOS 常见区间">
                      ${c.ios[fk].low.toFixed(2)} – ${c.ios[fk].high.toFixed(2)}
                    </td>
                    <td data-label="Android 中位数">
                      <strong>${c.android[fk].mid.toFixed(2)}</strong>
                    </td>
                    <td data-label="Android 常见区间">
                      ${c.android[fk].low.toFixed(2)} – ${c.android[fk].high.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Country-Specific Market Economics & Mediation Stack */}
        <section className="prose-panel">
          <h2>{c.nameZh}市场结构、买量 CPI 回本与聚合渠道组合（2027）</h2>
          <p>
            <strong>双端占比与设备结构：</strong>
            {profile.osShareZh}
          </p>
          <p>
            <strong>买量成本与广告回本（iOS {profile.cpiRangeIos} / Android {profile.cpiRangeAndroid}）：</strong>
            {profile.paybackNoteZh}
          </p>
          <p>
            <strong>{c.nameZh}推荐聚合广告源：</strong>
            {profile.mediationStack.join(" · ")}。{profile.mediationStrategyZh}
          </p>
          <p>
            <strong>隐私合规与本地审查注意：</strong>
            {profile.regulationAndPrivacyZh}
          </p>
        </section>

        {/* Country-Unique Local Calendar, Playbook & Pitfalls */}
        <section className="prose-panel">
          <h2>{c.nameZh} 2027 本土节日与预算波动日历</h2>
          <div className="season-bar-grid">
            {profile.localCalendarZh.map((slot) => (
              <div className="season-card" key={slot.window}>
                <span>{slot.window}</span>
                <strong>{slot.delta}</strong>
                <small>{slot.detail}</small>
              </div>
            ))}
          </div>

          <h3>{c.nameZh} 聚合底价与竞价实操三步法</h3>
          <ol>
            {profile.playbookZh.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          <h3>{c.nameZh}出海变现常见避坑点</h3>
          <ul>
            {c.pitfallsZh.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="zh-calc-h">
          <h2 id="zh-calc-h" style={{ fontSize: "1.3rem", marginBottom: 12, color: "#0f172a" }}>
            {c.nameZh} 专属 2027 收益估算器
          </h2>
          <EcpmCalculatorWidget lang="zh" defaultCountrySlug={c.slug} lockedCountrySlug={c.slug} />
        </section>

        <section className="prose-panel">
          <h2>{c.nameZh} eCPM 常见问题解答</h2>
          {faqs.map((f) => (
            <div key={f.question}>
              <p>
                <strong>{f.question}</strong>
              </p>
              <p>{f.answer}</p>
            </div>
          ))}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
            <a className="growth-btn growth-btn-primary" href="/zh/tools/revenue-drop-decomposer/">
              排查 {c.nameZh} 收入下跌原因
            </a>
            <a className="growth-btn" href="/zh/ecpm-benchmarks/">
              <BarChart3 size={16} aria-hidden="true" />
              返回全球 50 国总榜
            </a>
          </div>
        </section>

        <section aria-labelledby="zh-more-geo">
          <h2 id="zh-more-geo" style={{ fontSize: "1.2rem", marginBottom: 12, color: "#0f172a" }}>
            对比同梯度出海市场
          </h2>
          <div className="growth-card-grid">
            {siblings.map((other) => (
              <article className="growth-card" key={other.slug}>
                <span className={`tier-badge ${other.tier === "Tier 1" ? "tier-1" : other.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {other.code} · {other.tier}
                </span>
                <h3>{other.nameZh} 2027 eCPM</h3>
                <p>
                  激励视频 iOS ${other.ios.rewarded.mid.toFixed(2)} · Android ${other.android.rewarded.mid.toFixed(2)}
                </p>
                <a className="growth-card-link" href={`/zh/ecpm-benchmarks/${other.slug}/`}>
                  对比 {other.nameZh}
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
