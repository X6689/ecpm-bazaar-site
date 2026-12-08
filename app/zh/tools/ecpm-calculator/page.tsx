import type { Metadata } from "next";
import { Calculator } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";
import { EcpmCalculatorWidget } from "../../../components/tools/ecpm-calculator-widget";

export const metadata: Metadata = pageMetadata(
  "2027 移动广告 eCPM 与收益计算器（内置 50 国 AdMob/MAX 基准）",
  "按美国、日本、台湾、韩国、欧洲、印度、巴西等 50 国 2027 iOS/Android 基准 eCPM，一键计算手游与 App 的日/月/年广告收入、ARPDAU 与 Q1/Q4 季节区间。",
  "/zh/tools/ecpm-calculator/",
  { lang: "zh", enPath: "/tools/ecpm-calculator/", zhPath: "/zh/tools/ecpm-calculator/" }
);

export default function ZhEcpmCalculatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "2027 移动广告 eCPM 与收益计算器",
            description: "内置全球 50 国 2027 iOS/Android 基准的广告收入与 ARPDAU 测算器。",
            path: "/zh/tools/ecpm-calculator/",
            inLanguage: "zh-Hans",
            featureList: ["50 国 2027 基准一键带入", "支持 5 种广告格式与双端切换", "自动输出 Q1 淡季与 Q4 旺季收入区间"]
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "免费工具", path: "/zh/tools/" },
            { name: "2027 eCPM 收益计算器", path: "/zh/tools/ecpm-calculator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/tools/ecpm-calculator/"
        zhHref="/zh/tools/ecpm-calculator/"
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "免费工具", href: "/zh/tools/" },
          { label: "2027 eCPM 收益计算器" }
        ]}
        source="zh-tool-ecpm"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Calculator size={14} aria-hidden="true" />
            内置 50 国 2027 出海基准
          </p>
          <h1>2027 移动广告 eCPM 与收益计算器</h1>
          <p className="growth-hero-lede">
            输入你的 DAU、人均广告请求与填充率，选择目标出海国家与广告格式，立刻测算 AdMob / AppLovin MAX / Unity LevelPlay / TopOn 的月收入与 Ad ARPDAU。
          </p>
        </header>
        <EcpmCalculatorWidget lang="zh" />
      </GrowthPageFrame>
    </>
  );
}
