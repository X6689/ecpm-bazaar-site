import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";
import { QuickDropDecomposer } from "../../../components/quick-drop-decomposer";

export const metadata: Metadata = pageMetadata(
  "广告收入暴跌四因子拆解器（免 CSV 3 秒归因 AdMob/MAX/TopOn）",
  "输入两个周期的请求数、匹配数、展示数和收入，3 秒精确拆解流量、匹配率、展示率与 eCPM 的美元贡献值，一键复制 Slack/飞书排查简报。",
  "/zh/tools/revenue-drop-decomposer/",
  { lang: "zh", enPath: "/tools/revenue-drop-decomposer/", zhPath: "/zh/tools/revenue-drop-decomposer/" }
);

export default function ZhDropDecomposerPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "广告收入暴跌四因子拆解器",
            description: "免 CSV 的对数均值（LMDI）四因子移动广告收入归因工具。",
            path: "/zh/tools/revenue-drop-decomposer/",
            inLanguage: "zh-Hans",
            featureList: ["精确四因子美元归因", "内置 4 种典型暴跌预设", "一键复制飞书/Slack 团队简报"]
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "免费工具", path: "/zh/tools/" },
            { name: "四因子暴跌拆解器", path: "/zh/tools/revenue-drop-decomposer/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/tools/revenue-drop-decomposer/"
        zhHref="/zh/tools/revenue-drop-decomposer/"
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "免费工具", href: "/zh/tools/" },
          { label: "四因子暴跌拆解器" }
        ]}
        source="zh-tool-decomposer"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            免 CSV · LMDI 零误差归因
          </p>
          <h1>移动广告收入暴跌四因子拆解器</h1>
          <p className="growth-hero-lede">
            别一看到总收入下降就盲目怪 eCPM 或改底价。直接抄入两个周期的 4 个核心数字，瞬间看出损失到底出在流量、匹配率、展示率还是纯单价。
          </p>
        </header>
        <QuickDropDecomposer lang="zh" />
      </GrowthPageFrame>
    </>
  );
}
