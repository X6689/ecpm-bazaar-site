"use client";

import { useId, useMemo, useState } from "react";
import type { Lang } from "@/lib/language";
import { calculateArpdauLtv } from "@/lib/monetization-math";

export function ArpdauCalculatorWidget({ lang = "en" }: { lang?: Lang }) {
  const baseId = useId();
  const [dau, setDau] = useState("20000");
  const [adImp, setAdImp] = useState("4.2");
  const [fillRate, setFillRate] = useState("90");
  const [ecpm, setEcpm] = useState("11.5");
  const [payerRate, setPayerRate] = useState("1.8");
  const [arppu, setArppu] = useState("4.5");
  const [activeDays30, setActiveDays30] = useState("6.5");
  const [activeDays90, setActiveDays90] = useState("11.2");
  const [cpi, setCpi] = useState("0.85");

  const num = (v: string) => {
    const n = Number(v.replace(/,/g, "").trim());
    return Number.isFinite(n) && n >= 0 ? n : 0;
  };

  const res = useMemo(
    () =>
      calculateArpdauLtv({
        dau: num(dau),
        adImpressionsPerDau: num(adImp),
        fillRatePct: num(fillRate),
        ecpm: num(ecpm),
        iapPayerRatePct: num(payerRate),
        arppu: num(arppu),
        avgActiveDays30: num(activeDays30),
        avgActiveDays90: num(activeDays90),
        cpi: num(cpi)
      }),
    [dau, adImp, fillRate, ecpm, payerRate, arppu, activeDays30, activeDays90, cpi]
  );

  return (
    <div className="tool-workspace">
      <form className="tool-card" aria-labelledby={`${baseId}-h`} onSubmit={(e) => e.preventDefault()}>
        <h2 id={`${baseId}-h`}>
          {lang === "zh" ? "混合变现（广告 IAA + 内购 IAP）参数" : "Hybrid Monetization (Ads + IAP) Inputs"}
        </h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? "合并测算广告 ARPDAU 与内购 ARPDAU、30/90 天累计 LTV 与买量 CPI 回本天数。"
            : "Model blended Ad ARPDAU + IAP ARPDAU, Day-30 / Day-90 LTV, and User Acquisition CPI payback."}
        </p>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "广告变现 (IAA)" : "In-App Advertising (IAA)"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-dau`}>DAU</label>
              <input id={`${baseId}-dau`} name="dau" type="text" inputMode="numeric" className="tool-input" value={dau} onChange={(e) => setDau(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-imp`}>{lang === "zh" ? "人均广告请求" : "Ad Requests / DAU"}</label>
              <input id={`${baseId}-imp`} name="ad_imp" type="text" inputMode="decimal" className="tool-input" value={adImp} onChange={(e) => setAdImp(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-fill`}>{lang === "zh" ? "填充率 (%)" : "Fill Rate (%)"}</label>
              <input id={`${baseId}-fill`} name="fill" type="text" inputMode="decimal" className="tool-input" value={fillRate} onChange={(e) => setFillRate(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-ecpm`}>Blended eCPM ($)</label>
              <input id={`${baseId}-ecpm`} name="ecpm" type="text" inputMode="decimal" className="tool-input" value={ecpm} onChange={(e) => setEcpm(e.target.value)} />
            </div>
          </div>
        </fieldset>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "内购 (IAP) 与留存 / CPI" : "IAP, Active Days & UA CPI"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-pr`}>{lang === "zh" ? "日付费率 (%)" : "Daily IAP Payer Rate (%)"}</label>
              <input id={`${baseId}-pr`} name="payer_rate" type="text" inputMode="decimal" className="tool-input" value={payerRate} onChange={(e) => setPayerRate(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-arppu`}>{lang === "zh" ? "日 ARPPU ($)" : "Daily ARPPU ($)"}</label>
              <input id={`${baseId}-arppu`} name="arppu" type="text" inputMode="decimal" className="tool-input" value={arppu} onChange={(e) => setArppu(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-d30`}>{lang === "zh" ? "30 天人均活跃天数" : "Cumulative Active Days (D30)"}</label>
              <input id={`${baseId}-d30`} name="d30" type="text" inputMode="decimal" className="tool-input" value={activeDays30} onChange={(e) => setActiveDays30(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-d90`}>{lang === "zh" ? "90 天人均活跃天数" : "Cumulative Active Days (D90)"}</label>
              <input id={`${baseId}-d90`} name="d90" type="text" inputMode="decimal" className="tool-input" value={activeDays90} onChange={(e) => setActiveDays90(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-cpi`}>{lang === "zh" ? "买量单价 CPI ($)" : "Target UA CPI ($)"}</label>
              <input id={`${baseId}-cpi`} name="cpi" type="text" inputMode="decimal" className="tool-input" value={cpi} onChange={(e) => setCpi(e.target.value)} />
            </div>
          </div>
        </fieldset>
      </form>

      <div className="tool-card tool-card-dark" aria-live="polite" role="status">
        <h2>{lang === "zh" ? "ARPDAU 与 LTV 盈利测算结果" : "Blended ARPDAU, LTV & ROAS Output"}</h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? `广告贡献占比 ${res.adSharePct.toFixed(1)}% · 内购贡献占比 ${(100 - res.adSharePct).toFixed(1)}%`
            : `Ads share: ${res.adSharePct.toFixed(1)}% · IAP share: ${(100 - res.adSharePct).toFixed(1)}%`}
        </p>

        <div className="kpi-grid-2x2">
          <div className="kpi-tile kpi-tile-primary">
            <span>Total ARPDAU</span>
            <strong>${res.totalArpdau.toFixed(4)}</strong>
            <small>
              Ad ${res.adArpdau.toFixed(4)} + IAP ${res.iapArpdau.toFixed(4)}
            </small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "月总营收 (30 天)" : "Monthly Revenue (30d)"}</span>
            <strong>${res.monthlyRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })}</strong>
            <small>${res.dailyRevenue.toLocaleString("en-US", { maximumFractionDigits: 0 })} / day</small>
          </div>
          <div className="kpi-tile">
            <span>LTV D30 / D90</span>
            <strong>${res.ltv30.toFixed(2)} / ${res.ltv90.toFixed(2)}</strong>
            <small>D90 ROAS: {res.roas90Pct.toFixed(0)}%</small>
          </div>
          <div className={`kpi-tile ${res.roas90Pct >= 100 ? "kpi-tile-primary" : "kpi-tile-alert"}`}>
            <span>{lang === "zh" ? "预计 CPI 回本活跃天数" : "Active Days to Payback CPI"}</span>
            <strong>{res.paybackDays !== null ? `${res.paybackDays.toFixed(1)}d` : "—"}</strong>
            <small>{res.roas90Pct >= 100 ? "Profitable within D90" : "Below D90 breakeven"}</small>
          </div>
        </div>
      </div>
    </div>
  );
}
