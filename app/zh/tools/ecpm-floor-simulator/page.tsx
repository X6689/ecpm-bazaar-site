import type { Metadata } from "next";
import { Sliders } from "lucide-react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";
import { FloorSimulatorWidget } from "../../../components/tools/floor-simulator-widget";

export const metadata: Metadata = pageMetadata(
  "eCPM 底价 vs 填充率盈亏平衡模拟器（AdMob / AppLovin MAX / TopOn）",
  "在调高手动 eCPM 底价之前先算清楚保本匹配率红线：实时模拟提价幅度与匹配率下跌对月净收入的真实影响，避免涨了 eCPM 却亏了总收入。",
  "/zh/tools/ecpm-floor-simulator/",
  { lang: "zh", enPath: "/tools/ecpm-floor-simulator/", zhPath: "/zh/tools/ecpm-floor-simulator/" }
);

export default function ZhFloorSimulatorPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM 底价 vs 填充率盈亏平衡模拟器",
            description: "测算手动底价调整对匹配率与净收入盈亏平衡点的交互式模拟器。",
            path: "/zh/tools/ecpm-floor-simulator/",
            inLanguage: "zh-Hans",
            featureList: ["交互滑块实时模拟提价与掉填充", "精确计算保本匹配率红线", "自动给出净盈利/净亏损策略判定"]
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "免费工具", path: "/zh/tools/" },
            { name: "底价盈亏模拟器", path: "/zh/tools/ecpm-floor-simulator/" }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/tools/ecpm-floor-simulator/"
        zhHref="/zh/tools/ecpm-floor-simulator/"
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "免费工具", href: "/zh/tools/" },
          { label: "底价盈亏模拟器" }
        ]}
        source="zh-tool-floor"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <Sliders size={14} aria-hidden="true" />
            保本红线测算 · 防误伤填充
          </p>
          <h1>eCPM 底价 vs 填充率盈亏平衡模拟器</h1>
          <p className="growth-hero-lede">
            提高底价几乎总会让后台 eCPM 变好看，但只要匹配率跌幅超过保本红线，你每个月实际到手的美元就会变少。动手前先用滑块算清楚。
          </p>
        </header>
        <FloorSimulatorWidget lang="zh" />
      </GrowthPageFrame>
    </>
  );
}
