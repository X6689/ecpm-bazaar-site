import type { Metadata } from "next";
import { ArrowRight, BarChart3, BookOpen, Calculator, FileCheck2, Play, Sliders, Sparkles } from "lucide-react";
import { PILOT_COUNTRIES_2027 } from "@/lib/ecpm-benchmarks-2027";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../components/growth-page-frame";
import { JsonLd } from "../components/json-ld";
import { QuickDropDecomposer } from "../components/quick-drop-decomposer";

export const metadata: Metadata = pageMetadata(
  "eCPM Bazaar 中文出海专区 | 2027 移动广告 eCPM 基准、免费计算器与收入暴跌诊断",
  "专为中国出海手游与独立 App 团队打造：2027 全球 50 国 iOS/Android eCPM 基准、免 CSV 3 秒四因子暴跌拆解器、底价盈亏模拟器、app-ads.txt 校验器，及 AdMob/AppLovin MAX/Unity LevelPlay/TopOn 本地诊断。",
  "/zh/",
  { lang: "zh", enPath: "/", zhPath: "/zh/" }
);

export default function ZhHomePage() {
  const featuredCountries = PILOT_COUNTRIES_2027.slice(0, 6);

  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Bazaar 中文移动广告变现诊断与 2027 基准平台",
            description:
              "浏览器本地运行的 2027 全球 eCPM 基准查询、广告收入暴跌四因子拆解、底价模拟、app-ads.txt 校验与多平台 CSV 诊断工具。",
            path: "/zh/",
            inLanguage: "zh-Hans",
            featureList: [
              "免 CSV 3 秒四因子广告收入暴跌归因拆解",
              "2027 全球 50 国 iOS/Android eCPM 基准速查",
              "AdMob / AppLovin MAX / Unity LevelPlay / TopOn 诊断指南",
              "100% 浏览器本地运行，无需广告账号登录"
            ]
          }),
          breadcrumbSchema([{ name: "中文首页", path: "/zh/" }])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/"
        zhHref="/zh/"
        breadcrumbs={[{ label: "中文出海专区" }]}
        source="zh-homepage"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            2027 出海变现基准与归因工作台 · 100% 本地运行
          </p>
          <h1>3 秒定位移动广告收入暴跌主因，速查 2027 全球 50 国 eCPM 基准</h1>
          <p className="growth-hero-lede">
            面向出海手游和独立 App 团队：无需登录 AdMob、AppLovin MAX、Unity LevelPlay 或 TopOn 后台，不上传任何原始收益数据——直接用四因子拆解器区分流量、匹配率、展示率与单价变化，对照 2027 分国基准再决定是否改底价。
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
            <a className="bazaar-button bazaar-button-primary" href="/zh/ecpm-benchmarks/">
              <BarChart3 size={17} aria-hidden="true" />
              查看 2027 全球 50 国 eCPM 排行榜
            </a>
            <a className="bazaar-button bazaar-button-secondary" href="/zh/tools/">
              <Calculator size={17} aria-hidden="true" />
              全部免费变现工具
            </a>
            <a className="bazaar-button bazaar-button-secondary" href="/demo/">
              <Play size={17} aria-hidden="true" />
              上传 CSV 深度拆解
            </a>
          </div>
        </header>

        <section aria-labelledby="zh-quick-h">
          <h2 id="zh-quick-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            免 CSV 立即排查：输入 4 个数字拆解收入暴跌
          </h2>
          <QuickDropDecomposer lang="zh" compact />
        </section>

        <section aria-labelledby="zh-tools-h">
          <h2 id="zh-tools-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            出海开发者高频免费工具
          </h2>
          <div className="growth-card-grid">
            <article className="growth-card">
              <span className="growth-card-tag">收益预测</span>
              <h3>2027 移动广告 eCPM &amp; 收入计算器</h3>
              <p>内置美国、日本、台湾、韩国、巴西、印度等 50 国 2027 iOS/Android 基准，一键算出月收入、ARPDAU 与 Q1/Q4 淡旺季区间。</p>
              <a className="growth-card-link" href="/zh/tools/ecpm-calculator/">
                <Calculator size={15} aria-hidden="true" />
                打开计算器
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">底价风控</span>
              <h3>eCPM 底价 vs 填充率盈亏模拟器</h3>
              <p>调高 AdMob 或 MAX 手动底价前先算清保本匹配率红线，防止账面 eCPM 上涨但净收入反亏。</p>
              <a className="growth-card-link" href="/zh/tools/ecpm-floor-simulator/">
                <Sliders size={15} aria-hidden="true" />
                模拟底价盈亏
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">合规排错</span>
              <h3>免费 app-ads.txt 语法校验与生成器</h3>
              <p>本地检查字段数、重复行与 Google TAG ID（f08c47fec0942fa0），一键生成 AdMob/MAX/Unity/Mintegral/Pangle 模板。</p>
              <a className="growth-card-link" href="/zh/tools/app-ads-txt-validator/">
                <FileCheck2 size={15} aria-hidden="true" />
                立即校验
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          </div>
        </section>

        <section aria-labelledby="zh-bench-h">
          <h2 id="zh-bench-h" style={{ fontSize: "1.35rem", marginBottom: 14, color: "#0f172a" }}>
            2027 热门出海市场 eCPM 基准速查
          </h2>
          <div className="growth-card-grid">
            {featuredCountries.map((c) => (
              <article className="growth-card" key={c.slug}>
                <span className={`tier-badge ${c.tier === "Tier 1" ? "tier-1" : c.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {c.code} · {c.tier}
                </span>
                <h3>{c.nameZh} 2027 eCPM 基准</h3>
                <p>
                  激励视频 iOS <strong>${c.ios.rewarded.mid.toFixed(2)}</strong> / Android{" "}
                  <strong>${c.android.rewarded.mid.toFixed(2)}</strong> · 插屏 iOS{" "}
                  <strong>${c.ios.interstitial.mid.toFixed(2)}</strong> · 1月 Q1 典型回落 {c.q1DropPct}%
                </p>
                <a className="growth-card-link" href={`/zh/ecpm-benchmarks/${c.slug}/`}>
                  查看 {c.nameZh} 完整 5 格式基准
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="prose-panel">
          <h2 style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <BookOpen size={20} aria-hidden="true" />
            中文出海广告变现核心排查指南
          </h2>
          <ul>
            <li>
              <a href="/zh/learn/january-ecpm-drop-2027/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                2027 年 1 月 eCPM 暴跌指南：如何区分 Q1 预算重置与真实聚合故障？
              </a>
            </li>
            <li>
              <a href="/zh/learn/admob-ad-serving-limit-recovery/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                AdMob 广告投放受限（限流）怎么恢复？匹配率特征与自查清单
              </a>
            </li>
            <li>
              <a href="/zh/learn/applovin-max-ecpm-dropped/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                AppLovin MAX eCPM 突然下降排查：竞价源、Auto-CPM 与底价检查
              </a>
            </li>
            <li>
              <a href="/zh/learn/topon-ecpm-fill-rate-diagnosis/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                TopOn（Taku）填充率与 eCPM 下降诊断：出海分流量组与 Pangle/Mintegral 排查
              </a>
            </li>
            <li>
              <a href="/zh/learn/unity-levelplay-fill-rate-drop/" style={{ color: "#1d4ed8", fontWeight: 700 }}>
                Unity LevelPlay (ironSource) 填充率下降与 Adapter 版本冲突排查
              </a>
            </li>
          </ul>
        </section>
      </GrowthPageFrame>
    </>
  );
}
