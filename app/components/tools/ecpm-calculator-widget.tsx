"use client";

import { useId, useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  ECPM_BENCHMARKS_2027,
  FORMAT_LABELS,
  type AdFormatKey,
  type PlatformKey
} from "@/lib/ecpm-benchmarks-2027";
import type { Lang } from "@/lib/language";
import { calculateAdRevenue } from "@/lib/monetization-math";

type EcpmCalculatorWidgetProps = {
  lang?: Lang;
  defaultCountrySlug?: string;
  lockedCountrySlug?: string;
};

const FORMAT_KEYS: AdFormatKey[] = ["rewarded", "interstitial", "appOpen", "native", "banner"];

export function EcpmCalculatorWidget({
  lang = "en",
  defaultCountrySlug = "united-states",
  lockedCountrySlug
}: EcpmCalculatorWidgetProps) {
  const baseId = useId();
  const isLocked = Boolean(lockedCountrySlug);
  const [countrySlug, setCountrySlug] = useState(lockedCountrySlug ?? defaultCountrySlug);
  const [platform, setPlatform] = useState<PlatformKey>("ios");
  const [format, setFormat] = useState<AdFormatKey>("rewarded");
  const [dau, setDau] = useState("25000");
  const [impPerDau, setImpPerDau] = useState("2.5");
  const [fillRate, setFillRate] = useState("88");
  const [customEcpm, setCustomEcpm] = useState<string>("");

  const country = useMemo(
    () => ECPM_BENCHMARKS_2027.find((c) => c.slug === countrySlug) ?? ECPM_BENCHMARKS_2027[0],
    [countrySlug]
  );

  const benchmarkRange = country[platform][format];
  const parsedCustom = Number(customEcpm.replace(/,/g, "").trim());
  const effectiveEcpm = customEcpm.trim() !== "" && Number.isFinite(parsedCustom) && parsedCustom >= 0 ? parsedCustom : benchmarkRange.mid;

  const num = (v: string, fallback = 0) => {
    const n = Number(v.replace(/,/g, "").trim());
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };

  const result = useMemo(
    () =>
      calculateAdRevenue({
        dau: num(dau),
        impressionsPerDau: num(impPerDau),
        fillRatePct: num(fillRate, 85),
        ecpm: effectiveEcpm
      }),
    [dau, impPerDau, fillRate, effectiveEcpm]
  );

  const q1Daily = result.dailyRevenue * (1 + country.q1DropPct / 100);
  const q4Daily = result.dailyRevenue * (1 + country.q4LiftPct / 100);

  return (
    <div className="tool-workspace">
      <form className="tool-card" aria-labelledby={`${baseId}-title`} onSubmit={(e) => e.preventDefault()}>
        <h2 id={`${baseId}-title`}>
          {isLocked
            ? lang === "zh"
              ? `${country.nameZh} (${country.code}) 广告变现测算`
              : `${country.nameEn} (${country.code}) Revenue Estimator`
            : lang === "zh"
              ? "2027 移动广告 eCPM 与收入测算参数"
              : "2027 Mobile Ad eCPM & Revenue Inputs"}
        </h2>
        <p className="tool-subtitle">
          {isLocked
            ? lang === "zh"
              ? `已锁定${country.nameZh} 2027 中位基准，可切换双端/格式或输入实测 eCPM。`
              : `Pre-calibrated to ${country.nameEn} 2027 midpoints — adjust OS, format, DAU, or custom eCPM.`
            : lang === "zh"
              ? "选择目标国家、平台与广告格式，自动带入 2027 行业中位 eCPM，也可手动覆盖为你自己的实测 eCPM。"
              : "Pick any of 50 countries, OS, and format to load 2027 directional eCPM benchmarks, or enter your own eCPM."}
        </p>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "市场与广告格式" : "Market & Ad Format"}</legend>
          <div className="tool-field-grid">
            {isLocked ? (
              <div className="tool-field">
                <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1e293b" }}>
                  {lang === "zh" ? "当前国家" : "Target Market"}
                </span>
                <div className="tool-input" style={{ background: "#f8fafc", fontWeight: 700, color: "#0f172a" }}>
                  {lang === "zh" ? `${country.nameZh} (${country.code} · ${country.tier})` : `${country.nameEn} (${country.code} · ${country.tier})`}
                </div>
                <span className="tool-field-hint">
                  <a href={lang === "zh" ? "/zh/tools/ecpm-calculator/" : "/tools/ecpm-calculator/"} style={{ color: "#1d4ed8", textDecoration: "underline" }}>
                    {lang === "zh" ? "对比全部 50 国 →" : "Compare all 50 countries →"}
                  </a>
                </span>
              </div>
            ) : (
              <div className="tool-field">
                <label htmlFor={`${baseId}-country`}>{lang === "zh" ? "国家 / 地区（50 国）" : "Country (50 Markets)"}</label>
                <select
                  id={`${baseId}-country`}
                  name="country"
                  className="tool-select"
                  value={countrySlug}
                  onChange={(e) => {
                    setCountrySlug(e.target.value);
                    setCustomEcpm("");
                  }}
                >
                  {ECPM_BENCHMARKS_2027.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {lang === "zh" ? `${c.nameZh} (${c.code} · ${c.tier})` : `${c.nameEn} (${c.code} · ${c.tier})`}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="tool-field">
              <label htmlFor={`${baseId}-format`}>{lang === "zh" ? "广告格式" : "Ad Format"}</label>
              <select
                id={`${baseId}-format`}
                name="format"
                className="tool-select"
                value={format}
                onChange={(e) => {
                  setFormat(e.target.value as AdFormatKey);
                  setCustomEcpm("");
                }}
              >
                {FORMAT_KEYS.map((fk) => (
                  <option key={fk} value={fk}>
                    {lang === "zh" ? FORMAT_LABELS[fk].zh : FORMAT_LABELS[fk].en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="tool-field" style={{ marginTop: 14 }}>
            <span style={{ fontSize: "0.88rem", fontWeight: 600, color: "#1e293b" }}>
              {lang === "zh" ? "操作系统平台" : "Platform"}
            </span>
            <div className="tool-radio-group" role="radiogroup" aria-label="Platform">
              <label className="tool-radio-option">
                <input
                  type="radio"
                  name={`${baseId}-os`}
                  value="ios"
                  checked={platform === "ios"}
                  onChange={() => {
                    setPlatform("ios");
                    setCustomEcpm("");
                  }}
                />
                <span>iOS</span>
              </label>
              <label className="tool-radio-option">
                <input
                  type="radio"
                  name={`${baseId}-os`}
                  value="android"
                  checked={platform === "android"}
                  onChange={() => {
                    setPlatform("android");
                    setCustomEcpm("");
                  }}
                />
                <span>Android</span>
              </label>
            </div>
          </div>
        </fieldset>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "流量与填充参数" : "Traffic & Yield Metrics"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-dau`}>{lang === "zh" ? "日活跃用户 (DAU)" : "Daily Active Users (DAU)"}</label>
              <input id={`${baseId}-dau`} name="dau" type="text" inputMode="numeric" className="tool-input" value={dau} onChange={(e) => setDau(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-imp`}>{lang === "zh" ? "人均请求/展示机会" : "Ad Requests per DAU"}</label>
              <input id={`${baseId}-imp`} name="imp_per_dau" type="text" inputMode="decimal" className="tool-input" value={impPerDau} onChange={(e) => setImpPerDau(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-fill`}>{lang === "zh" ? "综合填充率 (Fill Rate %)" : "Effective Fill Rate (%)"}</label>
              <input id={`${baseId}-fill`} name="fill_rate" type="text" inputMode="decimal" className="tool-input" value={fillRate} onChange={(e) => setFillRate(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-ecpm`}>{lang === "zh" ? "自定义 eCPM（留空用 2027 基准）" : "Custom eCPM ($ — optional)"}</label>
              <input
                id={`${baseId}-ecpm`}
                name="custom_ecpm"
                type="text"
                inputMode="decimal"
                className="tool-input"
                placeholder={`2027 mid: $${benchmarkRange.mid.toFixed(2)}`}
                value={customEcpm}
                onChange={(e) => setCustomEcpm(e.target.value)}
              />
              <span className="tool-field-hint">
                {lang === "zh"
                  ? `2027 基准区间：$${benchmarkRange.low.toFixed(2)} – $${benchmarkRange.high.toFixed(2)}`
                  : `2027 benchmark range: $${benchmarkRange.low.toFixed(2)} – $${benchmarkRange.high.toFixed(2)}`}
              </span>
            </div>
          </div>
        </fieldset>
      </form>

      <div className="tool-card tool-card-dark" aria-live="polite" role="status">
        <h2>
          {lang === "zh"
            ? `${country.nameZh} · ${platform.toUpperCase()} ${FORMAT_LABELS[format].zh} 收入预测`
            : `${country.nameEn} · ${platform.toUpperCase()} ${FORMAT_LABELS[format].en} Forecast`}
        </h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? `采用 eCPM $${effectiveEcpm.toFixed(2)} · 每日有效展示 ${Math.round(result.dailyImpressions).toLocaleString("en-US")}`
            : `Using $${effectiveEcpm.toFixed(2)} eCPM · ${Math.round(result.dailyImpressions).toLocaleString("en-US")} daily impressions`}
        </p>

        <div className="kpi-grid-2x2">
          <div className="kpi-tile kpi-tile-primary">
            <span>{lang === "zh" ? "预计月收入 (30 天)" : "Monthly Ad Revenue"}</span>
            <strong>${result.monthlyRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })}</strong>
            <small>
              {lang === "zh"
                ? `年化约 $${result.yearlyRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })}`
                : `$${result.yearlyRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })} / year`}
            </small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "预计日收入" : "Daily Ad Revenue"}</span>
            <strong>${result.dailyRevenue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
            <small>Ad ARPDAU: ${result.adArpdau.toFixed(4)}</small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "1 月 Q1 淡季预估" : "Jan Q1 Low Estimate"}</span>
            <strong>${q1Daily.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/d</strong>
            <small>{country.q1DropPct}% typical Jan pullback</small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "Q4 旺季预估" : "Q4 Peak Estimate"}</span>
            <strong>${q4Daily.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/d</strong>
            <small>+{country.q4LiftPct}% Q4 holiday lift</small>
          </div>
        </div>

        {!isLocked ? (
          <div className="verdict-box">
            <strong>{lang === "zh" ? "2027 市场观察：" : "2027 Market Note: "}</strong>
            {lang === "zh" ? country.notesZh : country.notesEn}
            {country.isPilotPage ? (
              <div style={{ marginTop: 10 }}>
                <a
                  href={lang === "zh" ? `/zh/ecpm-benchmarks/${country.slug}/` : `/ecpm-benchmarks/${country.slug}/`}
                  style={{ color: "#93c5fd", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 5 }}
                >
                  {lang === "zh" ? `查看 ${country.nameZh} 2027 完整 5 格式基准与避坑指南` : `Open full ${country.nameEn} 2027 eCPM benchmark report`}
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
