import type { Metadata } from "next";
import { ArrowRight, BookOpenCheck } from "lucide-react";
import { breadcrumbSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { ZH_GUIDES_2027 } from "@/lib/zh-guides-2027";
import { GrowthPageFrame } from "../../components/growth-page-frame";
import { JsonLd } from "../../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "出海移动广告变现诊断指南 (2027) | AdMob、AppLovin MAX、LevelPlay、TopOn",
  "6 篇实战中文排查手册：2027 年 1 月 eCPM 暴跌应对、AdMob 收入下降 7 步法、AdMob 限流恢复、AppLovin MAX 竞价排查、Unity LevelPlay 与 TopOn 填充率诊断。",
  "/zh/learn/",
  { lang: "zh", enPath: "/learn/", zhPath: "/zh/learn/" }
);

export default function ZhLearnHubPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "中文首页", path: "/zh/" },
          { name: "中文排查指南", path: "/zh/learn/" }
        ])}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref="/learn/"
        zhHref="/zh/learn/"
        breadcrumbs={[{ label: "中文首页", href: "/zh/" }, { label: "中文排查指南" }]}
        source="zh-learn-hub"
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <BookOpenCheck size={14} aria-hidden="true" />
            2027 出海变现实战排查手册
          </p>
          <h1>AdMob、AppLovin MAX、Unity LevelPlay 与 TopOn 变现诊断指南</h1>
          <p className="growth-hero-lede">
            别一遇到广告收入暴跌就瞎改底价或盲换聚合。按“流量 → 匹配率 → 展示率 → 国家结构 → 季节性”顺序精准定位根因，配合免费计算器与 2027 分国基准快速止血。
          </p>
        </header>

        <section className="growth-card-grid">
          {ZH_GUIDES_2027.map((g) => (
            <article className="growth-card" key={g.slug}>
              <span className="growth-card-tag">{g.eyebrow}</span>
              <h3>{g.title}</h3>
              <p>{g.metaDescription}</p>
              <a className="growth-card-link" href={`/zh/learn/${g.slug}/`}>
                阅读完整排查手册
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            </article>
          ))}
        </section>
      </GrowthPageFrame>
    </>
  );
}
