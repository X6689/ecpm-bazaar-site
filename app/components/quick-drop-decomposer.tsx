"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight, Check, Copy, RotateCcw, Sparkles } from "lucide-react";
import { writeClipboardText } from "@/lib/clipboard";
import type { Lang } from "@/lib/language";
import { decomposeRevenueDrop, type DecompositionDriver } from "@/lib/monetization-math";
import { trackEvent } from "@/lib/validation-events";

type QuickDropDecomposerProps = {
  lang?: Lang;
  compact?: boolean;
};

type PresetKey = "match-drop" | "ecpm-jan" | "show-bug" | "traffic-event";

const PRESETS: Record<
  PresetKey,
  {
    labelEn: string;
    labelZh: string;
    p1: { requests: number; matched: number; impressions: number; revenue: number };
    p2: { requests: number; matched: number; impressions: number; revenue: number };
  }
> = {
  "match-drop": {
    labelEn: "Match rate drop",
    labelZh: "匹配率暴跌样例",
    p1: { requests: 120000, matched: 102000, impressions: 84000, revenue: 546 },
    p2: { requests: 122000, matched: 74400, impressions: 61500, revenue: 405 }
  },
  "ecpm-jan": {
    labelEn: "Jan Q1 eCPM crash",
    labelZh: "1 月 Q1 eCPM 暴跌",
    p1: { requests: 150000, matched: 132000, impressions: 108000, revenue: 972 },
    p2: { requests: 148000, matched: 130000, impressions: 106500, revenue: 671 }
  },
  "show-bug": {
    labelEn: "Show rate / SDK bug",
    labelZh: "展示率/SDK 异常",
    p1: { requests: 95000, matched: 82000, impressions: 69000, revenue: 414 },
    p2: { requests: 96000, matched: 83000, impressions: 51000, revenue: 311 }
  },
  "traffic-event": {
    labelEn: "Peak-hour traffic dip",
    labelZh: "高峰流量下滑",
    p1: { requests: 110000, matched: 94000, impressions: 78000, revenue: 468 },
    p2: { requests: 85000, matched: 73000, impressions: 60500, revenue: 369 }
  }
};

const DRIVER_META: Record<
  DecompositionDriver,
  {
    nameEn: string;
    nameZh: string;
    actionEn: string;
    actionZh: string;
    guideHrefEn: string;
    guideHrefZh: string;
  }
> = {
  traffic: {
    nameEn: "Ad Request Volume (Traffic / Exposure)",
    nameZh: "广告请求量（活跃流量 / 曝光机会下降）",
    actionEn:
      "eCPM and fill are not the primary culprit. Inspect DAU, sessions per user, placement entry triggers, or live-event / holiday peak-hour shifts before touching floors.",
    actionZh:
      "价格与填充并非主因。请先检查 DAU、人均会话、广告位触发逻辑或节假日/赛事高峰时段偏移，切勿先改底价。",
    guideHrefEn: "/learn/admob-impressions-dropped-ecpm-normal/",
    guideHrefZh: "/zh/learn/why-did-my-admob-revenue-drop/"
  },
  match_rate: {
    nameEn: "Match Rate (Ad Supply / Serving / Floors)",
    nameZh: "匹配率（广告供给 / 限流 / CMP / 底价过高）",
    actionEn:
      "Requests are arriving, but networks stopped matching them. Check Policy Center ad-serving limits, app-ads.txt, EEA/UK CMP consent, and recent eCPM floor changes first.",
    actionZh:
      "请求量正常但广告源匹配大幅下降。请优先排查 AdMob 政策中心限流、app-ads.txt 校验、欧盟 CMP 同意率以及近期是否调高了底价。",
    guideHrefEn: "/learn/admob-match-rate-dropped/",
    guideHrefZh: "/zh/learn/admob-ad-serving-limit-recovery/"
  },
  show_rate: {
    nameEn: "Show Rate (Preloading / Rendering / Latency)",
    nameZh: "展示率（预加载失效 / SDK 渲染 / 弱网超时）",
    actionEn:
      "Ads are being matched but failing to render on screen. Audit pre-caching timing, SDK/adapter version updates, ad expiration windows, and Android ANR/crash spikes.",
    actionZh:
      "广告已匹配但未成功展示给用户。请排查广告预加载是否过早失效、聚合 SDK/Adapter 版本更新、以及弱网或中低端机崩溃/超时问题。",
    guideHrefEn: "/learn/admob-show-rate-dropped/",
    guideHrefZh: "/zh/learn/why-did-my-admob-revenue-drop/"
  },
  ecpm: {
    nameEn: "Weighted eCPM (Pricing / Country Mix / Seasonality)",
    nameZh: "加权 eCPM（出价下降 / 国家结构稀释 / 季节性）",
    actionEn:
      "Volume, match rate, and show rate held steady. Next, split eCPM by country (Tier 1 vs Tier 3 share) and format, and verify whether this is a Q1 January budget reset.",
    actionZh:
      "请求、匹配和展示均较稳定，变化集中在单价。下一步请按国家拆分（排查是否印度/拉美等低价区占比上涨导致混合稀释），并对照 1 月 Q1 季节性回落规律。",
    guideHrefEn: "/learn/admob-ecpm-dropped-impressions-stable/",
    guideHrefZh: "/zh/learn/january-ecpm-drop-2027/"
  },
  balanced: {
    nameEn: "No Material Net Change",
    nameZh: "总收入无明显波动",
    actionEn: "Total revenue is nearly flat between both periods. Check segment-level country or placement CSV rows to spot offsetting shifts.",
    actionZh: "两个周期总收入基本持平。如需排查内部正负抵消（如美国下跌但印度上涨），建议上传完整 CSV 做分国拆解。",
    guideHrefEn: "/demo/",
    guideHrefZh: "/demo/"
  }
};

function fmtUsd(val: number): string {
  const sign = val < 0 ? "-" : val > 0 ? "+" : "";
  return `${sign}$${Math.abs(val).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function QuickDropDecomposer({ lang = "en", compact = false }: QuickDropDecomposerProps) {
  const baseId = useId();
  const [p1Req, setP1Req] = useState("120000");
  const [p1Mat, setP1Mat] = useState("102000");
  const [p1Imp, setP1Imp] = useState("84000");
  const [p1Rev, setP1Rev] = useState("546");

  const [p2Req, setP2Req] = useState("122000");
  const [p2Mat, setP2Mat] = useState("74400");
  const [p2Imp, setP2Imp] = useState("61500");
  const [p2Rev, setP2Rev] = useState("405");
  const [copied, setCopied] = useState(false);

  const num = (s: string) => {
    const parsed = Number(s.replace(/,/g, "").trim());
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  };

  const result = useMemo(
    () =>
      decomposeRevenueDrop(
        { requests: num(p1Req), matchedRequests: num(p1Mat), impressions: num(p1Imp), revenue: num(p1Rev) },
        { requests: num(p2Req), matchedRequests: num(p2Mat), impressions: num(p2Imp), revenue: num(p2Rev) }
      ),
    [p1Req, p1Mat, p1Imp, p1Rev, p2Req, p2Mat, p2Imp, p2Rev]
  );

  const driver = DRIVER_META[result.primaryDriver];
  const maxFactorAbs = Math.max(1, ...result.factors.map((f) => Math.abs(f.deltaUsd)));

  function applyPreset(key: PresetKey) {
    const preset = PRESETS[key];
    setP1Req(String(preset.p1.requests));
    setP1Mat(String(preset.p1.matched));
    setP1Imp(String(preset.p1.impressions));
    setP1Rev(String(preset.p1.revenue));
    setP2Req(String(preset.p2.requests));
    setP2Mat(String(preset.p2.matched));
    setP2Imp(String(preset.p2.impressions));
    setP2Rev(String(preset.p2.revenue));
    trackEvent("tool_calculated", { tool_name: "revenue-drop-decomposer", source_cta: key, lang });
  }

  async function handleCopySummary() {
    const lines =
      lang === "zh"
        ? [
            `【eCPM Bazaar 4 因子收入归因简报】`,
            `总收入变化: $${result.baselineRevenue.toFixed(2)} -> $${result.comparisonRevenue.toFixed(2)} (${fmtUsd(result.totalDeltaUsd)}, ${result.totalDeltaPct.toFixed(1)}%)`,
            `头号主因: ${driver.nameZh}`,
            `拆分贡献: 请求量 ${fmtUsd(result.factors[0].deltaUsd)} | 匹配率 ${fmtUsd(result.factors[1].deltaUsd)} | 展示率 ${fmtUsd(result.factors[2].deltaUsd)} | 加权 eCPM ${fmtUsd(result.factors[3].deltaUsd)}`,
            `建议首查: ${driver.actionZh}`,
            `在线复算: https://ecpmbazaar.com/zh/tools/revenue-drop-decomposer/`
          ]
        : [
            `[eCPM Bazaar 4-Factor Revenue Attribution]`,
            `Revenue: $${result.baselineRevenue.toFixed(2)} -> $${result.comparisonRevenue.toFixed(2)} (${fmtUsd(result.totalDeltaUsd)}, ${result.totalDeltaPct.toFixed(1)}%)`,
            `Primary Driver: ${driver.nameEn}`,
            `Breakdown: Requests ${fmtUsd(result.factors[0].deltaUsd)} | Match Rate ${fmtUsd(result.factors[1].deltaUsd)} | Show Rate ${fmtUsd(result.factors[2].deltaUsd)} | eCPM ${fmtUsd(result.factors[3].deltaUsd)}`,
            `First Check: ${driver.actionEn}`,
            `Verify online: https://ecpmbazaar.com/tools/revenue-drop-decomposer/`
          ];
    await writeClipboardText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const factorLabels = {
    traffic: lang === "zh" ? "1. 请求量（流量/曝光）" : "1. Requests (Traffic)",
    match_rate: lang === "zh" ? "2. 匹配率（Match Rate）" : "2. Match Rate",
    show_rate: lang === "zh" ? "3. 展示率（Show Rate）" : "3. Show Rate",
    ecpm: lang === "zh" ? "4. 加权 eCPM（单价/结构）" : "4. Weighted eCPM"
  };

  return (
    <div className="tool-workspace">
      <form
        className="tool-card"
        aria-labelledby={`${baseId}-heading`}
        onSubmit={(e) => {
          e.preventDefault();
          trackEvent("tool_calculated", { tool_name: "revenue-drop-decomposer", lang });
        }}
      >
        <h2 id={`${baseId}-heading`}>
          {lang === "zh" ? "免 CSV 3 秒四因子归因计算器" : "Zero-CSV 4-Factor Ad Revenue Drop Decomposer"}
        </h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? "直接抄入 AdMob / AppLovin MAX / LevelPlay 两个周期的 4 个数字，精确拆出每个因子的美元贡献值（对数均值 LMDI 零误差分解）。"
            : "Paste 4 numbers from any two periods in AdMob, AppLovin MAX, or LevelPlay to isolate the exact dollar impact of Traffic, Match Rate, Show Rate, and eCPM (exact LMDI attribution)."}
        </p>

        <div className="tool-preset-bar" role="group" aria-label={lang === "zh" ? "预设异常场景" : "Sample scenarios"}>
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button key={key} type="button" className="growth-btn growth-btn-sm" onClick={() => applyPreset(key)}>
              <Sparkles size={13} aria-hidden="true" />
              {lang === "zh" ? PRESETS[key].labelZh : PRESETS[key].labelEn}
            </button>
          ))}
        </div>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "基准周期（P1 · 正常期）" : "Baseline Period (P1 · Normal)"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-p1-req`}>{lang === "zh" ? "请求数 (Requests)" : "Ad Requests"}</label>
              <input id={`${baseId}-p1-req`} name="p1_requests" type="text" inputMode="numeric" className="tool-input" value={p1Req} onChange={(e) => setP1Req(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p1-mat`}>{lang === "zh" ? "匹配请求 (Matched)" : "Matched Requests"}</label>
              <input id={`${baseId}-p1-mat`} name="p1_matched" type="text" inputMode="numeric" className="tool-input" value={p1Mat} onChange={(e) => setP1Mat(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p1-imp`}>{lang === "zh" ? "展示数 (Impressions)" : "Impressions"}</label>
              <input id={`${baseId}-p1-imp`} name="p1_impressions" type="text" inputMode="numeric" className="tool-input" value={p1Imp} onChange={(e) => setP1Imp(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p1-rev`}>{lang === "zh" ? "总收入 (USD $)" : "Revenue (USD $)"}</label>
              <input id={`${baseId}-p1-rev`} name="p1_revenue" type="text" inputMode="decimal" className="tool-input" value={p1Rev} onChange={(e) => setP1Rev(e.target.value)} />
            </div>
          </div>
        </fieldset>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "对比周期（P2 · 异常期）" : "Comparison Period (P2 · Drop Window)"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-p2-req`}>{lang === "zh" ? "请求数 (Requests)" : "Ad Requests"}</label>
              <input id={`${baseId}-p2-req`} name="p2_requests" type="text" inputMode="numeric" className="tool-input" value={p2Req} onChange={(e) => setP2Req(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p2-mat`}>{lang === "zh" ? "匹配请求 (Matched)" : "Matched Requests"}</label>
              <input id={`${baseId}-p2-mat`} name="p2_matched" type="text" inputMode="numeric" className="tool-input" value={p2Mat} onChange={(e) => setP2Mat(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p2-imp`}>{lang === "zh" ? "展示数 (Impressions)" : "Impressions"}</label>
              <input id={`${baseId}-p2-imp`} name="p2_impressions" type="text" inputMode="numeric" className="tool-input" value={p2Imp} onChange={(e) => setP2Imp(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-p2-rev`}>{lang === "zh" ? "总收入 (USD $)" : "Revenue (USD $)"}</label>
              <input id={`${baseId}-p2-rev`} name="p2_revenue" type="text" inputMode="decimal" className="tool-input" value={p2Rev} onChange={(e) => setP2Rev(e.target.value)} />
            </div>
          </div>
        </fieldset>

        <div className="tool-preset-bar">
          <button type="button" className="growth-btn growth-btn-primary" onClick={handleCopySummary}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? (lang === "zh" ? "已复制团队简报" : "Copied team brief") : lang === "zh" ? "复制 Slack/飞书归因简报" : "Copy Slack / Team Brief"}
          </button>
          <button type="button" className="growth-btn" onClick={() => applyPreset("match-drop")}>
            <RotateCcw size={15} aria-hidden="true" />
            {lang === "zh" ? "重置" : "Reset"}
          </button>
        </div>
      </form>

      <div className="tool-card tool-card-dark" aria-live="polite" role="status">
        <h2>{lang === "zh" ? "四因子美元贡献拆解结果" : "Exact 4-Factor Dollar Attribution"}</h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? "公式：收入 = 请求数 × 匹配率 × 展示率 × (eCPM ÷ 1000)"
            : "Identity: Revenue = Requests × Match Rate × Show Rate × (eCPM ÷ 1,000)"}
        </p>

        <div className="kpi-grid-2x2">
          <div className={`kpi-tile ${result.isDrop ? "kpi-tile-alert" : "kpi-tile-primary"}`}>
            <span>{lang === "zh" ? "净收入变化" : "Net Revenue Change"}</span>
            <strong>{fmtUsd(result.totalDeltaUsd)}</strong>
            <small>
              {result.totalDeltaPct >= 0 ? "+" : ""}
              {result.totalDeltaPct.toFixed(1)}% (${result.baselineRevenue.toFixed(0)} → ${result.comparisonRevenue.toFixed(0)})
            </small>
          </div>
          <div className="kpi-tile kpi-tile-primary">
            <span>{lang === "zh" ? "头号主因 (#1 Driver)" : "Primary Driver"}</span>
            <strong style={{ fontSize: "1.05rem" }}>{lang === "zh" ? driver.nameZh : driver.nameEn}</strong>
            <small>
              {lang === "zh"
                ? `eCPM: $${result.baselineEcpm.toFixed(2)} → $${result.comparisonEcpm.toFixed(2)}`
                : `eCPM: $${result.baselineEcpm.toFixed(2)} → $${result.comparisonEcpm.toFixed(2)}`}
            </small>
          </div>
        </div>

        <div className="waterfall-list">
          {result.factors.map((f) => {
            const widthPct = Math.min(100, Math.max(4, (Math.abs(f.deltaUsd) / maxFactorAbs) * 100));
            return (
              <div className="waterfall-row" key={f.key}>
                <div className="waterfall-row-head">
                  <span>{factorLabels[f.key]}</span>
                  <strong style={{ color: f.deltaUsd < -0.01 ? "#fca5a5" : f.deltaUsd > 0.01 ? "#6ee7b7" : "#e2e8f0" }}>
                    {fmtUsd(f.deltaUsd)} ({f.pctChange >= 0 ? "+" : ""}
                    {f.pctChange.toFixed(1)}%)
                  </strong>
                </div>
                <div className="waterfall-track" aria-hidden="true">
                  <div
                    className={f.deltaUsd < 0 ? "waterfall-fill-neg" : "waterfall-fill-pos"}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="verdict-box">
          <strong>{lang === "zh" ? "推荐第一步动作：" : "Recommended First Check: "}</strong>
          {lang === "zh" ? driver.actionZh : driver.actionEn}
          <div style={{ marginTop: 10, display: "flex", flexWrap: "wrap", gap: 14 }}>
            <a
              href={lang === "zh" ? driver.guideHrefZh : driver.guideHrefEn}
              style={{ color: "#93c5fd", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}
            >
              {lang === "zh" ? "阅读对应排查指南" : "Read matching diagnostic guide"}
              <ArrowRight size={14} aria-hidden="true" />
            </a>
            {compact ? (
              <a
                href="/demo/"
                style={{ color: "#6ee7b7", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}
              >
                {lang === "zh" ? "上传 CSV 做 7 维分国拆解" : "Upload CSV for 7-dimension GEO split"}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
