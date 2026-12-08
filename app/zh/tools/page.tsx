import type { Metadata } from "next";
import { ArrowRight, BarChart3, Calculator, FileCheck2, Play, Sliders, Sparkles } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "免费移动广告变现工具合集 (2027) | eCPM、ARPDAU、底价模拟与 app-ads.txt 校验",
  "6 款纯浏览器本地运行的出海手游与 App 变现免费工具：四因子暴跌拆解器、2027 50 国 eCPM 收益计算器、底价盈亏模拟器、app-ads.txt 校验器与多平台 CSV 诊断工作台。",
  "/zh/tools/",
  { lang: "zh", enPath: "/tools/", zhPath: "/zh/tools/" }
);

const TOOLS_ZH = [
  {
    tag: "暴跌归因",
    title: "免 CSV 四因子广告收入暴跌拆解器",
    text: "输入两个周期的请求数、匹配数、展示数和收入，3 秒拆解流量、匹配率、展示率与 eCPM 美元贡献，支持一键复制团队简报。",
    href: "/zh/tools/revenue-drop-decomposer/",
    cta: "打开四因子拆解器",
    icon: Sparkles
  },
  {
    tag: "2027 预测",
    title: "2027 移动广告 eCPM & 收益计算器",
    text: "内置全球 50 国 iOS/Android 2027 基准数据，一键估算日/月/年广告收入、Ad ARPDAU 与 Q1/Q4 淡旺季波幅。",
    href: "/zh/tools/ecpm-calculator/",
    cta: "打开 eCPM 计算器",
    icon: Calculator
  },
  {
    tag: "底价模拟",
    title: "eCPM 底价 vs 填充率盈亏平衡模拟器",
    text: "拖动预期涨价与掉填充滑块，立刻算出调高底价后的真实净月收入盈亏与最低保本匹配率红线。",
    href: "/zh/tools/ecpm-floor-simulator/",
    cta: "模拟底价盈亏",
    icon: Sliders
  },
  {
    tag: "IAB 校验",
    title: "免费 app-ads.txt 语法校验与一键生成器",
    text: "纯前端校验字段数、重复行、DIRECT/RESELLER 与 Google TAG ID，避免静默掉填充。",
    href: "/zh/tools/app-ads-txt-validator/",
    cta: "校验 app-ads.txt",
    icon: FileCheck2
  },
  {
    tag: "混合变现",
    title: "手游 ARPDAU 与 IAA+IAP 混合 LTV 计算器",
    text: "同时测算广告 + 内购总 ARPDAU、30/90 天 LTV 与买量 CPI 回本天数。",
    href: "/tools/arpdau-calculator/",
    cta: "打开 ARPDAU 工具",
    icon: BarChart3
  },
  {
    tag: "深度 CSV",
    title: "多平台 CSV 7 维本地归因工作台",
    text: "支持 AdMob、AppLovin MAX、Unity LevelPlay、TopOn 脱敏报表本地解析，按国家、广告位与广告源定位异常。",
    href: "/demo/",
    cta: "打开 CSV 工作台",
    icon: Play
  }
];

export default function ZhToolsHubPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Bazaar 中文移动广告变现工具箱",
            description: "面向出海开发者的免费浏览器本地广告变现计算与诊断工具合集。",
            path: "/zh/tools/",
            inLanguage: "zh-Hans",
            featureList: TOOLS_ZH.map((t) => t.title)
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "免费变现工具", path: "/zh/tools/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/tools/"
        zhHref="/zh/tools/"
        breadcrumbs={[{ label: "中文首页", href: "/zh/" }, { label: "免费变现工具" }]}
        source="zh-tools-hub"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Calculator size={14} aria-hidden="true" />
            6 款免费出海变现工具 · 100% 浏览器本地运行
          </p>
          <h1>免费移动广告变现工具与计算器合集 (2027)</h1>
          <p className="growth-hero-lede">
            全部工具零登录、零上传、零服务器存储，覆盖 AdMob、AppLovin MAX、Unity LevelPlay 与 TopOn 出海团队日常收入测算、底价风控、合规检测与异常归因。
          </p>
        </header>

        <section className="growth-card-grid">
          {TOOLS_ZH.map((tool) => {
            const Icon = tool.icon;
            return (
              <article className="growth-card" key={tool.href}>
                <span className="growth-card-tag">{tool.tag}</span>
                <h3>{tool.title}</h3>
                <p>{tool.text}</p>
                <a className="growth-card-link" href={tool.href}>
                  <Icon size={15} aria-hidden="true" />
                  {tool.cta}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </section>
      </GrowthPageFrame>
    </>
  );
}
