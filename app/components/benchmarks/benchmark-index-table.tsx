"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight, Check, Code2, Copy } from "lucide-react";
import { writeClipboardText } from "@/lib/clipboard";
import {
  ECPM_BENCHMARKS_2027,
  type CountryEcpmBenchmark,
  type GeoTier,
  type PlatformKey
} from "@/lib/ecpm-benchmarks-2027";
import type { Lang } from "@/lib/language";
import { trackEvent } from "@/lib/validation-events";

type SortColumn = "name" | "rewarded" | "interstitial" | "appOpen" | "banner" | "usIndex" | "q1Drop";
type SortDir = "ascending" | "descending";

const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

export function BenchmarkIndexTable({ lang = "en" }: { lang?: Lang }) {
  const baseId = useId();
  const [platform, setPlatform] = useState<PlatformKey>("ios");
  const [tierFilter, setTierFilter] = useState<GeoTier | "All">("All");
  const [query, setQuery] = useState("");
  const [sortCol, setSortCol] = useState<SortColumn>("rewarded");
  const [sortDir, setSortDir] = useState<SortDir>("descending");
  const [statusAnnouncement, setStatusAnnouncement] = useState("");
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const filteredAndSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ECPM_BENCHMARKS_2027.filter((c) => {
      if (tierFilter !== "All" && c.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        c.nameEn.toLowerCase().includes(q) ||
        c.nameZh.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q)
      );
    });

    const factor = sortDir === "ascending" ? 1 : -1;
    return filtered.slice().sort((a, b) => {
      if (sortCol === "name") {
        const na = lang === "zh" ? a.nameZh : a.nameEn;
        const nb = lang === "zh" ? b.nameZh : b.nameEn;
        return factor * collator.compare(na, nb);
      }
      const val = (c: CountryEcpmBenchmark): number => {
        if (sortCol === "usIndex") return c.usIndexPct;
        if (sortCol === "q1Drop") return c.q1DropPct;
        return c[platform][sortCol].mid;
      };
      return factor * (val(a) - val(b));
    });
  }, [platform, tierFilter, query, sortCol, sortDir, lang]);

  function handleSort(col: SortColumn, label: string) {
    const nextDir: SortDir = sortCol === col && sortDir === "ascending" ? "descending" : "ascending";
    setSortCol(col);
    setSortDir(nextDir);
    setStatusAnnouncement(
      lang === "zh"
        ? `已按 ${label} ${nextDir === "ascending" ? "升序" : "降序"}排列，共 ${filteredAndSorted.length} 个国家`
        : `Sorted by ${label}, ${nextDir}, ${filteredAndSorted.length} countries`
    );
    trackEvent("benchmark_filtered", { filter_type: "sort", filter_value: `${col}-${nextDir}` });
  }

  const embedSnippet = `<div style="border:1px solid #dbe4f0;border-radius:12px;padding:14px;font-family:system-ui,sans-serif;max-width:560px">
  <p style="margin:0 0 8px;font-weight:700">2027 Mobile Ad eCPM Benchmarks (US iOS Midpoints)</p>
  <p style="margin:0 0 8px;font-size:14px">Rewarded Video: <strong>$21.80</strong> · Interstitial: <strong>$12.64</strong> · App Open: <strong>$6.54</strong> · Banner: <strong>$0.98</strong></p>
  <p style="margin:0;font-size:12px">Source: <a href="https://ecpmbazaar.com/ecpm-benchmarks/" rel="noopener">eCPM Bazaar 2027 50-Country Mobile Ad eCPM Index</a></p>
</div>`;

  async function handleCopyEmbed() {
    await writeClipboardText(embedSnippet);
    setCopiedEmbed(true);
    trackEvent("embed_copied", { page_path: lang === "zh" ? "/zh/ecpm-benchmarks/" : "/ecpm-benchmarks/" });
    setTimeout(() => setCopiedEmbed(false), 2200);
  }

  const columns: { key: SortColumn; label: string }[] = [
    { key: "name", label: lang === "zh" ? "国家 / 地区" : "Country" },
    { key: "rewarded", label: lang === "zh" ? "激励视频" : "Rewarded" },
    { key: "interstitial", label: lang === "zh" ? "插屏" : "Interstitial" },
    { key: "appOpen", label: lang === "zh" ? "开屏" : "App Open" },
    { key: "banner", label: lang === "zh" ? "横幅" : "Banner" },
    { key: "usIndex", label: lang === "zh" ? "相对美国" : "% of US" },
    { key: "q1Drop", label: lang === "zh" ? "1月 Q1 波动" : "Jan Q1 Shift" }
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <search>
        <form className="benchmark-filter-bar" onSubmit={(e) => e.preventDefault()}>
          <div className="tool-field" style={{ flex: "1 1 220px" }}>
            <label htmlFor={`${baseId}-q`}>{lang === "zh" ? "搜索国家或大洲" : "Filter country or region"}</label>
            <input
              id={`${baseId}-q`}
              type="search"
              name="q"
              className="tool-input"
              placeholder={lang === "zh" ? "如：美国、JP、Europe..." : "e.g., United States, JP, Europe..."}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="tool-field">
            <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1e293b" }}>
              {lang === "zh" ? "平台切换" : "Platform"}
            </span>
            <div className="tool-radio-group" role="radiogroup" aria-label="Platform">
              <label className="tool-radio-option">
                <input
                  type="radio"
                  name={`${baseId}-os`}
                  value="ios"
                  checked={platform === "ios"}
                  onChange={() => setPlatform("ios")}
                />
                <span>iOS</span>
              </label>
              <label className="tool-radio-option">
                <input
                  type="radio"
                  name={`${baseId}-os`}
                  value="android"
                  checked={platform === "android"}
                  onChange={() => setPlatform("android")}
                />
                <span>Android</span>
              </label>
            </div>
          </div>

          <div className="tool-field">
            <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1e293b" }}>
              {lang === "zh" ? "市场分层" : "GEO Tier"}
            </span>
            <div className="tool-radio-group" role="radiogroup" aria-label="GEO Tier">
              {(["All", "Tier 1", "Tier 2", "Tier 3"] as const).map((tier) => (
                <label key={tier} className="tool-radio-option">
                  <input
                    type="radio"
                    name={`${baseId}-tier`}
                    value={tier}
                    checked={tierFilter === tier}
                    onChange={() => setTierFilter(tier)}
                  />
                  <span>{tier === "All" && lang === "zh" ? "全部 50 国" : tier}</span>
                </label>
              ))}
            </div>
          </div>
        </form>
      </search>

      <div role="status" className="visually-hidden" aria-live="polite">
        {statusAnnouncement}
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-labelledby={`${baseId}-caption`}
        className="benchmark-table-wrapper"
      >
        <table className="benchmark-table">
          <caption id={`${baseId}-caption`}>
            {lang === "zh"
              ? `2027 全球移动广告 eCPM 基准表（${platform.toUpperCase()} 中位数 · USD · 显示 ${filteredAndSorted.length} / 50 国）`
              : `2027 Global Mobile Ad eCPM Benchmarks (${platform.toUpperCase()} Midpoints · USD · Showing ${filteredAndSorted.length} of 50 Countries)`}
          </caption>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  scope="col"
                  key={col.key}
                  aria-sort={sortCol === col.key ? sortDir : undefined}
                >
                  <button
                    type="button"
                    className="sort-header-btn"
                    aria-description="Sortable"
                    onClick={() => handleSort(col.key, col.label)}
                  >
                    <span>{col.label}</span>
                    <span className="sort-indicator" aria-hidden="true" />
                  </button>
                </th>
              ))}
              <th scope="col">{lang === "zh" ? "分层与详情" : "Tier & Report"}</th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((c) => {
              const p = c[platform];
              const detailHref = c.isPilotPage
                ? lang === "zh"
                  ? `/zh/ecpm-benchmarks/${c.slug}/`
                  : `/ecpm-benchmarks/${c.slug}/`
                : null;
              return (
                <tr key={c.slug}>
                  <th scope="row">
                    {detailHref ? (
                      <a href={detailHref} style={{ color: "#1d4ed8", textDecoration: "underline", textUnderlineOffset: 3 }}>
                        {lang === "zh" ? `${c.nameZh} (${c.code})` : `${c.nameEn} (${c.code})`}
                      </a>
                    ) : (
                      <span>{lang === "zh" ? `${c.nameZh} (${c.code})` : `${c.nameEn} (${c.code})`}</span>
                    )}
                  </th>
                  <td data-label={columns[1].label}>
                    <strong>${p.rewarded.mid.toFixed(2)}</strong>
                  </td>
                  <td data-label={columns[2].label}>${p.interstitial.mid.toFixed(2)}</td>
                  <td data-label={columns[3].label}>${p.appOpen.mid.toFixed(2)}</td>
                  <td data-label={columns[4].label}>${p.banner.mid.toFixed(2)}</td>
                  <td data-label={columns[5].label}>{c.usIndexPct}%</td>
                  <td data-label={columns[6].label}>{c.q1DropPct}%</td>
                  <td data-label={lang === "zh" ? "分层与详情" : "Tier & Report"}>
                    <span className={`tier-badge ${c.tier === "Tier 1" ? "tier-1" : c.tier === "Tier 2" ? "tier-2" : "tier-3"}`}>
                      {c.tier}
                    </span>{" "}
                    {detailHref ? (
                      <a href={detailHref} style={{ color: "#1d4ed8", fontWeight: 700, marginLeft: 6, display: "inline-flex", alignItems: "center", gap: 3 }}>
                        {lang === "zh" ? "详表" : "Deep dive"}
                        <ArrowRight size={13} aria-hidden="true" />
                      </a>
                    ) : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Embeddable Benchmark Attribution Widget (Organic Backlink Magnet) */}
      <section className="prose-panel" aria-labelledby={`${baseId}-embed-h`}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <h2 id={`${baseId}-embed-h`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Code2 size={20} aria-hidden="true" />
              {lang === "zh" ? "免费嵌入 2027 eCPM 基准卡片（欢迎博客/文档引用）" : "Free Embeddable 2027 eCPM Summary Card (Cite on Your Blog)"}
            </h2>
            <p style={{ marginTop: 4 }}>
              {lang === "zh"
                ? "在你的出海变现博客、开发者文档或周报中直接嵌入此轻量 HTML 卡片（零脚本、不拖慢加载）。"
                : "Drop this zero-JavaScript HTML benchmark summary card into your game-dev blog, mediation post, or investor memo."}
            </p>
          </div>
          <button type="button" className="growth-btn growth-btn-primary" onClick={handleCopyEmbed}>
            {copiedEmbed ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copiedEmbed ? (lang === "zh" ? "已复制嵌入代码" : "Copied HTML snippet") : lang === "zh" ? "复制嵌入代码" : "Copy Embed HTML"}
          </button>
        </div>
        <pre className="embed-code-box">
          <code>{embedSnippet}</code>
        </pre>
      </section>
    </div>
  );
}
