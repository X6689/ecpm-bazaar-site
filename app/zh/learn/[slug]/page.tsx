import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BarChart3, Calculator, ClipboardCheck } from "lucide-react";
import { breadcrumbSchema, howToSchema, techArticleSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { getZhGuide, ZH_GUIDES_2027 } from "@/lib/zh-guides-2027";
import { GrowthPageFrame } from "../../../components/growth-page-frame";
import { JsonLd } from "../../../components/json-ld";

type ZhGuidePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return ZH_GUIDES_2027.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: ZhGuidePageProps): Metadata {
  const g = getZhGuide(params.slug);
  if (!g) return {};
  return pageMetadata(g.metaTitle, g.metaDescription, `/zh/learn/${g.slug}/`, {
    lang: "zh",
    type: "article",
    enPath: `/learn/${g.slug}/`,
    zhPath: `/zh/learn/${g.slug}/`
  });
}

export default function ZhGuideDetailPage({ params }: ZhGuidePageProps) {
  const g = getZhGuide(params.slug);
  if (!g) notFound();

  const others = ZH_GUIDES_2027.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          techArticleSchema({
            headline: g.title,
            description: g.metaDescription,
            path: `/zh/learn/${g.slug}/`,
            inLanguage: "zh-Hans"
          }),
          howToSchema({
            name: `${g.title} — 实操排查步骤`,
            description: g.metaDescription,
            steps: g.checks,
            path: `/zh/learn/${g.slug}/`
          }),
          breadcrumbSchema([
            { name: "中文首页", path: "/zh/" },
            { name: "中文排查指南", path: "/zh/learn/" },
            { name: g.title, path: `/zh/learn/${g.slug}/` }
          ])
        ]}
      />
      <GrowthPageFrame
        fixedLang="zh"
        enHref={`/learn/${g.slug}/`}
        zhHref={`/zh/learn/${g.slug}/`}
        breadcrumbs={[
          { label: "中文首页", href: "/zh/" },
          { label: "排查指南", href: "/zh/learn/" },
          { label: g.eyebrow }
        ]}
        source={`zh-learn-${g.slug}`}
      >
        <header className="growth-hero">
          <p className="growth-eyebrow">
            <ClipboardCheck size={14} aria-hidden="true" />
            {g.eyebrow} · 2026 年 12 月更新
          </p>
          <h1>{g.title}</h1>
          <p className="growth-hero-lede">{g.intro}</p>
        </header>

        <article className="prose-panel">
          <h2>核心结论（先看这里）</h2>
          {g.directAnswer.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="tool-fieldset" style={{ marginTop: 6 }}>
            <p style={{ margin: 0, fontWeight: 700, color: "#1e3a8a" }}>{g.formula}</p>
          </div>

          <h2>标准自查步骤清单</h2>
          <ol>
            {g.checks.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>

          {g.sections.map((s) => (
            <div key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </div>
          ))}

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
            <a className="growth-btn growth-btn-primary" href="/zh/tools/revenue-drop-decomposer/">
              <Calculator size={16} aria-hidden="true" />
              立即用四因子拆解器验证
            </a>
            <a className="growth-btn" href="/zh/ecpm-benchmarks/">
              <BarChart3 size={16} aria-hidden="true" />
              对照 2027 50 国 eCPM 基准
            </a>
            <a className="growth-btn" href="/zh/tools/app-ads-txt-validator/">
              校验 app-ads.txt
            </a>
          </div>
        </article>

        <section aria-labelledby="zh-related-h">
          <h2 id="zh-related-h" style={{ fontSize: "1.2rem", marginBottom: 12, color: "#0f172a" }}>
            更多中文变现诊断指南
          </h2>
          <div className="growth-card-grid">
            {others.map((o) => (
              <article className="growth-card" key={o.slug}>
                <span className="growth-card-tag">{o.eyebrow}</span>
                <h3>{o.title}</h3>
                <p>{o.metaDescription}</p>
                <a className="growth-card-link" href={`/zh/learn/${o.slug}/`}>
                  阅读指南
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
