"use client";

import { ArrowRight, BarChart3, BookOpen, Calculator, FileCheck2, FileSpreadsheet, Layers3, Play, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import { PILOT_COUNTRIES_2027 } from "@/lib/ecpm-benchmarks-2027";
import { useLanguagePreference } from "@/lib/language";
import { trackEvent } from "@/lib/validation-events";
import { AndroidAppBanner } from "./components/android-app-banner";
import {
  CaseMiniChart,
  DataSafetyDiagram,
  DiagnosisFlow,
  DiagnosisPreview,
  ResourceFeatureCard,
  SafetyChecklist,
  SectionChapterHeader
} from "./components/diagnosis-visuals";
import { ProductNav } from "./components/product-nav";
import { QuickDropDecomposer } from "./components/quick-drop-decomposer";
import { SignalTabs } from "./components/signal-tabs";
import { SiteFooter } from "./site-footer";

const copy = {
  en: {
    heroEyebrow: "2027 Mobile Ad eCPM Benchmarks & Drop Diagnostics",
    heroTitle: "Diagnose mobile ad revenue drops & benchmark 2027 eCPMs in seconds.",
    heroText:
      "Start with our zero-CSV 4-factor revenue drop decomposer, compare 50-country 2027 iOS & Android eCPM benchmarks, or upload anonymized CSV rows from AdMob, AppLovin MAX, Unity LevelPlay, and TopOn locally in your browser.",
    heroPrimary: "Try CSV Diagnoser",
    heroSecondary: "2027 eCPM Benchmarks",
    heroTemplate: "Open 5 Free Monetization Tools",
    trust: ["100% browser-local", "No SDK or login", "50-country 2027 data", "Anonymized CSV ready"],
    quickEyebrow: "00 / Instant Tool",
    quickTitle: "Decompose a revenue drop in 3 seconds — no CSV required.",
    quickText:
      "Enter 4 numbers from any two periods to separate Requests, Match Rate, Show Rate, and eCPM before touching mediation floors.",
    toolsEyebrow: "01 / Free Toolkit",
    toolsTitle: "Five browser-only calculators built for mobile ad monetization.",
    toolsText: "Zero signup walls, zero server uploads — fast answers for AdMob, AppLovin MAX, Unity LevelPlay, and TopOn teams.",
    benchEyebrow: "02 / 2027 eCPM Index",
    benchTitle: "2027 Global Mobile Ad eCPM Benchmarks (Top Markets Snapshot)",
    benchText: "Directional 2027 iOS & Android eCPM midpoints across key Tier 1, Tier 2, and Tier 3 GEOs. Click any country for seasonal Q1/Q4 curves and a pre-filled revenue calculator.",
    signalEyebrow: "03 / Diagnose",
    signalTitle: "Seven signals before you blame eCPM.",
    signalText: "Start with the signal that moved first. A blended number is a headline, not a diagnosis.",
    flowEyebrow: "04 / Separate",
    flowTitle: "A short evidence trail, not another dashboard.",
    flowText: "The public workflow keeps the first decision simple: compare matching periods, find the strongest signal, then decide what deserves a deeper check.",
    flowSteps: [
      { number: "01", title: "Decompose", text: "Test 4 numbers instantly or upload an anonymized CSV." },
      { number: "02", title: "Benchmark", text: "Compare against 50-country 2027 iOS/Android eCPM ranges & Q1 seasonality." },
      { number: "03", title: "Act", text: "Fix the #1 confirmed driver instead of guessing at eCPM floors." }
    ],
    scenariosEyebrow: "05 / Patterns",
    scenariosTitle: "Four common ways a revenue drop is misread.",
    scenariosText: "Every chart below is a directional sample, not customer data. The case pages explain the evidence to look for.",
    observed: "Observed change",
    driver: "Most likely driver",
    viewCase: "View case",
    scenarios: [
      { id: "case-i", type: "pricing" as const, title: "Impressions stable, weighted eCPM down", observed: "Exposure stays close to normal while rewarded pricing falls.", driver: "Pricing, Q1 reset, or demand movement after mix checks" },
      { id: "case-ii", type: "fill" as const, title: "Fill rate dropped before revenue", observed: "Requests remain present, but fewer opportunities are filled.", driver: "Source availability, ad serving limit, or mediation floor" },
      { id: "case-iii", type: "geo" as const, title: "Country mix distorts blended eCPM", observed: "Top-country pricing is stable; lower-value GEO share grows.", driver: "Traffic composition, not a global price collapse" },
      { id: "case-iv", type: "timing" as const, title: "Live events reduce peak-hour impressions", observed: "Peak exposure falls while price and fill stay close to normal.", driver: "Audience timing or product behavior" }
    ],
    safetyEyebrow: "06 / Safety and method",
    safetyTitle: "Your account stays out of the first diagnosis.",
    safetyText: "Every calculator and CSV parser runs locally in your browser. Remove private identifiers before sharing anything for a second look.",
    safetyItems: ["No account credentials", "No API keys", "No SDK", "Remove private identifiers", "CSV stays in the browser"],
    readMethod: "Read the method",
    readPrivacy: "View data safety",
    resourcesEyebrow: "07 / Resources",
    resourcesTitle: "Use the right level of help for the question.",
    resourcesText: "Jump straight into calculators, 2027 benchmarks, multi-platform troubleshooting guides, or full CSV diagnosis.",
    finalTitle: "Facing a January or sudden ad revenue drop?",
    finalText: "Start with our 2027 Q1 Drop Guide or browser-only CSV diagnoser before altering floors.",
    finalDemo: "Open CSV Diagnoser",
    finalFree: "Read 2027 Q1 Drop Guide"
  },
  zh: {
    heroEyebrow: "2027 移动广告 eCPM 基准与暴跌归因诊断",
    heroTitle: "3 秒拆解移动广告收入暴跌，速查 2027 全球 50 国 eCPM 基准。",
    heroText:
      "无需登录广告后台、无需先整理 CSV：直接用免上传四因子归因器定位头号主因，对照 2027 iOS/Android 分国 eCPM 基准，或上传 AdMob、AppLovin MAX、Unity LevelPlay、TopOn 脱敏报表做 7 维本地深度拆解。",
    heroPrimary: "打开 CSV 深度诊断",
    heroSecondary: "查看 2027 全球 eCPM 基准",
    heroTemplate: "使用 5 款免费变现小工具",
    trust: ["100% 浏览器本地运行", "无需 SDK / 登录", "50 国 2027 基准数据", "支持脱敏 CSV"],
    quickEyebrow: "00 / 即时工具",
    quickTitle: "免 CSV 3 秒定位广告收入暴跌主因。",
    quickText: "直接输入两个周期的请求数、匹配数、展示数和收入，精准分离流量、匹配率、展示率与 eCPM 贡献。",
    toolsEyebrow: "01 / 免费变现工具箱",
    toolsTitle: "专为手游与独立 App 变现打造的 5 款浏览器本地工具。",
    toolsText: "零注册门槛、零数据上传——覆盖 AdMob、AppLovin MAX、Unity LevelPlay 与 TopOn 核心日常场景。",
    benchEyebrow: "02 / 2027 eCPM 基准指数",
    benchTitle: "2027 全球核心出海市场 eCPM 基准速览",
    benchText: "覆盖 T1/T2/T3 主力市场的 2027 iOS 与 Android 中位 eCPM，点击任意国家查看 Q1/Q4 季节系数与预填计算器。",
    signalEyebrow: "03 / 诊断顺序",
    signalTitle: "别急着怪 eCPM，先看七个信号。",
    signalText: "先找到最早发生变化的信号。混合指标只是一句标题，不是诊断本身。",
    flowEyebrow: "04 / 分离",
    flowTitle: "一条简短的证据链，而不是又一个仪表盘。",
    flowText: "公开流程把第一步保持简单：对比可匹配周期，找到最强信号，再决定哪些问题值得深入检查。",
    flowSteps: [
      { number: "01", title: "快速拆解", text: "输入 4 个数字秒出结果，或上传脱敏 CSV。" },
      { number: "02", title: "对照基准", text: "对比 50 国 2027 eCPM 区间与 Q1 季节波动。" },
      { number: "03", title: "精准行动", text: "只动已证实的头号因子，避免盲调底价误伤填充。" }
    ],
    scenariosEyebrow: "05 / 常见误读",
    scenariosTitle: "广告收入下降最常被误读的四种情况。",
    scenariosText: "所有图表都是方向性样例，不是客户数据。案例页会解释需要寻找哪些证据。",
    observed: "观察到的变化",
    driver: "最可能驱动因素",
    viewCase: "查看案例",
    scenarios: [
      { id: "case-i", type: "pricing" as const, title: "展示稳定，加权 eCPM 下降", observed: "曝光量接近正常，但激励广告价格下降。", driver: "在排除结构变化后，可能是 Q1 预算重置或需求移动" },
      { id: "case-ii", type: "fill" as const, title: "收入前，填充率先下降", observed: "请求仍在发生，但可填充机会减少。", driver: "广告源可用性、限流或聚合底价过高" },
      { id: "case-iii", type: "geo" as const, title: "国家结构扭曲混合 eCPM", observed: "高价值国家价格稳定，低价值 GEO 的展示占比增加。", driver: "流量结构稀释，而非全局价格崩塌" },
      { id: "case-iv", type: "timing" as const, title: "大型活动减少高峰展示", observed: "高峰曝光下降，但价格与填充接近正常。", driver: "用户时段行为或产品行为" }
    ],
    safetyEyebrow: "06 / 安全与方法",
    safetyTitle: "第一轮诊断不需要接触你的账号。",
    safetyText: "所有工具与 CSV 解析均在浏览器本地执行。任何需要进一步查看的数据，都应先移除私密标识。",
    safetyItems: ["无需账号凭证", "无需 API key", "无需 SDK", "移除私密标识", "CSV 停留在浏览器中"],
    readMethod: "阅读诊断方法",
    readPrivacy: "查看数据安全",
    resourcesEyebrow: "07 / 核心资源",
    resourcesTitle: "按当前问题直达最合适的工具与指南。",
    resourcesText: "一键进入免费变现计算器、2027 全球基准、多聚合平台排查指南或完整 CSV 工作台。",
    finalTitle: "遇到 1 月 Q1 暴跌或突发广告收入下滑？",
    finalText: "改底价前，先用四因子归因器或 2027 Q1 暴跌排查指南确认真因。",
    finalDemo: "打开 CSV 深度诊断",
    finalFree: "阅读 2027 年 1 月暴跌指南"
  }
} as const;

export default function HomeVisual() {
  const [lang, setLang] = useLanguagePreference("en");
  const t = copy[lang];
  const topBenchmarks = PILOT_COUNTRIES_2027.slice(0, 6);

  return (
    <main className="bazaar-page bazaar-home" lang={lang === "zh" ? "zh-CN" : "en"}>
      <ProductNav lang={lang} setLang={setLang} enHref="/" zhHref="/zh/" />
      <section className="bazaar-hero" id="top">
        <div className="bazaar-hero-copy">
          <p className="bazaar-eyebrow">
            <Sparkles size={15} aria-hidden="true" />
            {t.heroEyebrow}
          </p>
          <h1>{t.heroTitle}</h1>
          <p className="bazaar-hero-lede">{t.heroText}</p>
          <div className="bazaar-actions">
            <a
              className="bazaar-button bazaar-button-primary"
              href="/demo/?sample=synthetic&compare=last-7-days"
              onClick={() => trackEvent("sample_demo_started", { page_path: "/", source_cta: "visual-home-hero", sample_type: "synthetic" })}
            >
              <Play size={17} aria-hidden="true" />
              {t.heroPrimary}
            </a>
            <a className="bazaar-button bazaar-button-secondary" href={lang === "zh" ? "/zh/ecpm-benchmarks/" : "/ecpm-benchmarks/"}>
              <BarChart3 size={17} aria-hidden="true" />
              {t.heroSecondary}
            </a>
          </div>
          <a className="bazaar-text-link" href={lang === "zh" ? "/zh/tools/" : "/tools/"}>
            {t.heroTemplate}
            <ArrowRight size={15} aria-hidden="true" />
          </a>
          <div className="bazaar-trust-chips" aria-label="Data safety features">
            {t.trust.map((item) => (
              <span key={item}>
                <ShieldCheck size={15} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <DiagnosisPreview lang={lang} />
      </section>

      {/* Instant Zero-CSV 4-Factor Drop Decomposer (kills 0-input homepage friction) */}
      <section className="home-quick-tool-section" id="quick-decomposer">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.quickEyebrow.split(" / ")[0]}
            eyebrow={t.quickEyebrow.split(" / ")[1] ?? t.quickEyebrow}
            title={t.quickTitle}
            description={t.quickText}
          />
          <QuickDropDecomposer lang={lang} compact />
        </div>
      </section>

      {/* Free Monetization Tools Cluster */}
      <section className="bazaar-section">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.toolsEyebrow.split(" / ")[0]}
            eyebrow={t.toolsEyebrow.split(" / ")[1] ?? t.toolsEyebrow}
            title={t.toolsTitle}
            description={t.toolsText}
          />
          <div className="growth-card-grid">
            <article className="growth-card">
              <span className="growth-card-tag">Calculator</span>
              <h3>{lang === "zh" ? "2027 移动广告 eCPM & 收入计算器" : "2027 Mobile Ad eCPM & Revenue Calculator"}</h3>
              <p>{lang === "zh" ? "按 50 国 2027 基准、iOS/Android 与广告格式一键测算日/月/年收入与 ARPDAU。" : "Forecast daily, monthly, and yearly ad revenue using 50-country 2027 iOS & Android benchmarks."}</p>
              <a className="growth-card-link" href={lang === "zh" ? "/zh/tools/ecpm-calculator/" : "/tools/ecpm-calculator/"}>
                <Calculator size={15} aria-hidden="true" />
                {lang === "zh" ? "打开计算器" : "Open eCPM Calculator"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">Attribution</span>
              <h3>{lang === "zh" ? "广告收入暴跌四因子拆解器" : "4-Factor Ad Revenue Drop Decomposer"}</h3>
              <p>{lang === "zh" ? "无需 CSV，输入 4 个指标瞬间拆解请求量、匹配率、展示率与 eCPM 美元贡献。" : "Zero-CSV LMDI attribution separating Requests, Match Rate, Show Rate, and eCPM in 3 seconds."}</p>
              <a className="growth-card-link" href={lang === "zh" ? "/zh/tools/revenue-drop-decomposer/" : "/tools/revenue-drop-decomposer/"}>
                <Sparkles size={15} aria-hidden="true" />
                {lang === "zh" ? "打开拆解器" : "Open Decomposer"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">Floor Modeling</span>
              <h3>{lang === "zh" ? "eCPM 底价 vs 填充率盈亏模拟器" : "eCPM Floor vs. Fill Rate Trade-Off Simulator"}</h3>
              <p>{lang === "zh" ? "拖动底价滑块，实时计算提价后匹配率最多能掉多少才不会亏掉净收入。" : "Calculate exact break-even match rate before raising AdMob or mediation eCPM floors."}</p>
              <a className="growth-card-link" href={lang === "zh" ? "/zh/tools/ecpm-floor-simulator/" : "/tools/ecpm-floor-simulator/"}>
                <Sliders size={15} aria-hidden="true" />
                {lang === "zh" ? "模拟底价盈亏" : "Simulate Floor Impact"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">IAB Compliance</span>
              <h3>{lang === "zh" ? "免费 app-ads.txt 语法校验与生成器" : "Free app-ads.txt Validator & Generator"}</h3>
              <p>{lang === "zh" ? "浏览器本地校验字段、重复行与 Google TAG ID，一键生成主流聚合平台模板。" : "Audit syntax, duplicates, and Google/AppLovin/Unity TAG IDs locally to prevent silent fill drops."}</p>
              <a className="growth-card-link" href={lang === "zh" ? "/zh/tools/app-ads-txt-validator/" : "/tools/app-ads-txt-validator/"}>
                <FileCheck2 size={15} aria-hidden="true" />
                {lang === "zh" ? "立即校验" : "Validate app-ads.txt"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">Hybrid LTV</span>
              <h3>{lang === "zh" ? "手游 ARPDAU 与 IAA+IAP LTV 计算器" : "Mobile Game ARPDAU & Hybrid LTV Calculator"}</h3>
              <p>{lang === "zh" ? "合并广告与内购 ARPDAU，测算 30/90 天 LTV、ROAS 与买量回本周期。" : "Model blended Ad + IAP ARPDAU, Day-30/90 LTV, and UA CPI payback days."}</p>
              <a className="growth-card-link" href="/tools/arpdau-calculator/">
                <BarChart3 size={15} aria-hidden="true" />
                {lang === "zh" ? "打开 ARPDAU 工具" : "Open ARPDAU Calculator"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
            <article className="growth-card">
              <span className="growth-card-tag">Deep CSV</span>
              <h3>{lang === "zh" ? "多平台 CSV 7 维深度归因工作台" : "Browser-Only CSV Revenue Drop Diagnoser"}</h3>
              <p>{lang === "zh" ? "支持 AdMob、AppLovin MAX、Unity LevelPlay、TopOn 报表，自动拆解分国/分广告位异常。" : "Upload anonymized CSV rows to isolate country mix, placement, ad source, and timing shifts."}</p>
              <a className="growth-card-link" href="/demo/">
                <Play size={15} aria-hidden="true" />
                {lang === "zh" ? "打开 CSV 工作台" : "Launch CSV Diagnoser"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 2027 Benchmark Snapshot */}
      <section className="bazaar-section bazaar-section-muted">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.benchEyebrow.split(" / ")[0]}
            eyebrow={t.benchEyebrow.split(" / ")[1] ?? t.benchEyebrow}
            title={t.benchTitle}
            description={t.benchText}
          />
          <div className="growth-card-grid">
            {topBenchmarks.map((c) => (
              <article className="growth-card" key={c.slug}>
                <span className={`tier-badge ${c.tier === "Tier 1" ? "tier-1" : c.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                  {c.code} · {c.tier}
                </span>
                <h3>{lang === "zh" ? `${c.nameZh} 2027 eCPM 基准` : `${c.nameEn} 2027 eCPM`}</h3>
                <p>
                  {lang === "zh"
                    ? `激励视频 iOS $${c.ios.rewarded.mid.toFixed(2)} / Android $${c.android.rewarded.mid.toFixed(2)} · 插屏 iOS $${c.ios.interstitial.mid.toFixed(2)} · Q1 典型回落 ${c.q1DropPct}%`
                    : `Rewarded iOS $${c.ios.rewarded.mid.toFixed(2)} / Android $${c.android.rewarded.mid.toFixed(2)} · Interstitial iOS $${c.ios.interstitial.mid.toFixed(2)} · Jan Q1 shift ${c.q1DropPct}%`}
                </p>
                <a className="growth-card-link" href={lang === "zh" ? `/zh/ecpm-benchmarks/${c.slug}/` : `/ecpm-benchmarks/${c.slug}/`}>
                  {lang === "zh" ? `查看 ${c.nameZh} 完整 5 格式数据` : `View ${c.nameEn} 5-format table`}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 22 }}>
            <a className="bazaar-button bazaar-button-primary" href={lang === "zh" ? "/zh/ecpm-benchmarks/" : "/ecpm-benchmarks/"}>
              <BarChart3 size={17} aria-hidden="true" />
              {lang === "zh" ? "浏览全部 50 国 2027 eCPM 排行榜与可嵌入组件" : "Explore All 50 Countries in the 2027 eCPM Index"}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="bazaar-section">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.signalEyebrow.split(" / ")[0]}
            eyebrow={t.signalEyebrow.split(" / ")[1] ?? t.signalEyebrow}
            title={t.signalTitle}
            description={t.signalText}
          />
          <SignalTabs lang={lang} />
        </div>
      </section>

      <section className="bazaar-section bazaar-section-muted">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.flowEyebrow.split(" / ")[0]}
            eyebrow={t.flowEyebrow.split(" / ")[1] ?? t.flowEyebrow}
            title={t.flowTitle}
            description={t.flowText}
          />
          <DiagnosisFlow steps={t.flowSteps} />
        </div>
      </section>

      <section className="bazaar-section bazaar-scenarios-section">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.scenariosEyebrow.split(" / ")[0]}
            eyebrow={t.scenariosEyebrow.split(" / ")[1] ?? t.scenariosEyebrow}
            title={t.scenariosTitle}
            description={t.scenariosText}
          />
          <div className="scenario-diagnosis-grid">
            {t.scenarios.map((scenario) => (
              <article className="scenario-diagnosis-card" key={scenario.id}>
                <CaseMiniChart type={scenario.type} label="Directional sample" />
                <h3>{scenario.title}</h3>
                <dl>
                  <div>
                    <dt>{t.observed}</dt>
                    <dd>{scenario.observed}</dd>
                  </div>
                  <div>
                    <dt>{t.driver}</dt>
                    <dd>{scenario.driver}</dd>
                  </div>
                </dl>
                <a href={`/cases/#${scenario.id}`}>
                  {t.viewCase}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Google Play Companion App Bridge */}
      <section className="bazaar-section">
        <div className="bazaar-container">
          <AndroidAppBanner lang={lang} source="homepage" />
        </div>
      </section>

      <section className="bazaar-section bazaar-section-safety">
        <div className="bazaar-container safety-layout">
          <div>
            <p className="chapter-eyebrow">
              <span>{t.safetyEyebrow.split(" / ")[0]}</span>
              {t.safetyEyebrow.split(" / ")[1] ?? t.safetyEyebrow}
            </p>
            <h2>{t.safetyTitle}</h2>
            <p>{t.safetyText}</p>
            <SafetyChecklist items={t.safetyItems} />
            <div className="bazaar-inline-links">
              <a href="/method/">
                {t.readMethod}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="/privacy/">
                {t.readPrivacy}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <DataSafetyDiagram lang={lang} />
        </div>
      </section>

      <section className="bazaar-section bazaar-resource-section" id="resources">
        <div className="bazaar-container">
          <SectionChapterHeader
            number={t.resourcesEyebrow.split(" / ")[0]}
            eyebrow={t.resourcesEyebrow.split(" / ")[1] ?? t.resourcesEyebrow}
            title={t.resourcesTitle}
            description={t.resourcesText}
          />
          <div className="resource-feature-grid">
            <ResourceFeatureCard
              label="Primary"
              title="CSV Diagnoser"
              text="Use sample data or an anonymized CSV to isolate the #1 driver."
              href="/demo/?sample=synthetic&compare=last-7-days"
              size="large"
              icon={<Play size={20} aria-hidden="true" />}
              action="Open CSV Diagnoser"
            />
            <ResourceFeatureCard
              label="2027 Data"
              title="50-Country eCPM Index"
              text="Compare iOS & Android eCPMs by format, tier, and Q1 seasonality."
              href="/ecpm-benchmarks/"
              size="medium"
              icon={<BarChart3 size={20} aria-hidden="true" />}
              action="View 2027 Index"
            />
            <ResourceFeatureCard
              label="Prepare"
              title="CSV Templates"
              text="Map AdMob, AppLovin MAX, LevelPlay, and TopOn export columns."
              href="/templates/"
              size="medium"
              icon={<FileSpreadsheet size={20} aria-hidden="true" />}
              action="View templates"
            />
            <ResourceFeatureCard label="Guides" title="18 Platform Guides" href="/learn/" size="small" icon={<BookOpen size={18} aria-hidden="true" />} action="Browse" />
            <ResourceFeatureCard label="Patterns" title="Cases" href="/cases/" size="small" icon={<Layers3 size={18} aria-hidden="true" />} action="View" />
            <ResourceFeatureCard label="Trust" title="FAQ & privacy" href="/faq/" size="small" action="Open" />
          </div>
        </div>
      </section>

      <section className="bazaar-final-cta">
        <div className="bazaar-container">
          <div>
            <p className="bazaar-eyebrow">eCPM Bazaar</p>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
          <div className="bazaar-actions">
            <a className="bazaar-button bazaar-button-light" href="/demo/?sample=synthetic&compare=last-7-days">
              {t.finalDemo}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a className="bazaar-button bazaar-button-dark-outline" href={lang === "zh" ? "/zh/learn/january-ecpm-drop-2027/" : "/learn/january-ecpm-drop-2027/"}>
              {t.finalFree}
            </a>
          </div>
        </div>
      </section>
      <SiteFooter lang={lang} />
    </main>
  );
}
