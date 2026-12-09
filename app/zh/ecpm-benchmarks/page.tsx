import type { Metadata } from "next";
import { ArrowRight, BarChart3 } from "lucide-react";
import { PILOT_COUNTRIES_2027 } from "@/lib/ecpm-benchmarks-2027";
import { breadcrumbSchema, datasetSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { BenchmarkIndexTable } from "../../components/benchmarks/benchmark-index-table";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "2027 全球 50 国移动广告 eCPM 基准排行榜（iOS & Android | AdMob / MAX / TopOn）",
  "一键查询 2027 全球 50 个出海国家与地区的激励视频、插屏、开屏、原生与横幅广告 eCPM 基准（iOS vs Android）、相对美国折算系数及 1 月 Q1 季节回落参考。",
  "/zh/ecpm-benchmarks/",
  { lang: "zh", enPath: "/ecpm-benchmarks/", zhPath: "/zh/ecpm-benchmarks/" }
);

export default function ZhBenchmarksIndexPage() {
  return (
    <>
      <JsonLd
        data={[
          datasetSchema({
            name: "2027 全球 50 国移动广告 eCPM 基准指数（中文版）",
            description:
              "2027 年全球 50 个主要出海国家与地区的移动应用及手游广告 eCPM 参考数据集，完整覆盖 iOS 与 Android 双端、激励视频/插屏/开屏/原生/横幅 5 大核心广告格式、相对美国市场折算系数以及 Q1 1 月回落与 Q4 旺季波动规律，适用于 AdMob、AppLovin MAX、Unity LevelPlay 与 TopOn 变现诊断。",
            path: "/zh/ecpm-benchmarks/",
            spatialCoverage: "Global (50 Countries)",
            inLanguage: "zh-Hans"
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "2027 全球 eCPM 基准", path: "/zh/ecpm-benchmarks/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/ecpm-benchmarks/"
        zhHref="/zh/ecpm-benchmarks/"
        breadcrumbs={[{ label: "中文首页", href: "/zh/" }, { label: "2027 全球 eCPM 基准" }]}
        source="zh-benchmarks-index"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <BarChart3 size={14} aria-hidden="true" />
            2027 全球 50 国数据集 · iOS / Android 双端
          </p>
          <h1>2027 全球 50 国移动广告 eCPM 基准排行榜</h1>
          <p className="growth-hero-lede">
            面向出海手游与 App 开发者：支持按 T1/T2/T3 分层筛选、切换 iOS/Android、点击列头任意排序，或进入下方 15 个热门出海国家查看本地变现避坑建议与预填收益计算器。
          </p>
        </header>

        <BenchmarkIndexTable lang="zh" />

        <section aria-labelledby="zh-pilot-h">
          <h2 id="zh-pilot-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            15 个热门出海国家 2027 深度基准报告
          </h2>
          <div className="growth-card-grid">
            {PILOT_COUNTRIES_2027.map((c) => (
              <article className="growth-card" key={c.slug}>
                <span className={`tier-badge ${c.tier === "Tier 1" ? "tier-1" : c.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {c.code} · {c.tier} · 美国的 {c.usIndexPct}%
                </span>
                <h3>{c.nameZh} 2027 eCPM 基准</h3>
                <p>
                  激励视频 iOS <strong>${c.ios.rewarded.mid.toFixed(2)}</strong> / Android{" "}
                  <strong>${c.android.rewarded.mid.toFixed(2)}</strong> · 1 月 Q1 波动 {c.q1DropPct}%
                </p>
                <a className="growth-card-link" href={`/zh/ecpm-benchmarks/${c.slug}/`}>
                  查看 {c.nameZh} 详细基准与计算器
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
