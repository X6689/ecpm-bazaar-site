"use client";

import { useId, useMemo, useState } from "react";
import type { Lang } from "@/lib/language";
import { simulateFloorImpact } from "@/lib/monetization-math";

export function FloorSimulatorWidget({ lang = "en" }: { lang?: Lang }) {
  const baseId = useId();
  const [dailyReq, setDailyReq] = useState("100000");
  const [curMatch, setCurMatch] = useState("85");
  const [showRate, setShowRate] = useState("82");
  const [curEcpm, setCurEcpm] = useState("9.50");
  const [liftPct, setLiftPct] = useState(20);
  const [matchDropPct, setMatchDropPct] = useState(22);

  const num = (v: string, fb = 0) => {
    const n = Number(v.replace(/,/g, "").trim());
    return Number.isFinite(n) && n >= 0 ? n : fb;
  };

  const res = useMemo(
    () =>
      simulateFloorImpact({
        dailyRequests: num(dailyReq, 100000),
        currentMatchRatePct: num(curMatch, 85),
        showRatePct: num(showRate, 82),
        currentEcpm: num(curEcpm, 9.5),
        floorEcpmLiftPct: liftPct,
        expectedMatchDropPct: matchDropPct
      }),
    [dailyReq, curMatch, showRate, curEcpm, liftPct, matchDropPct]
  );

  return (
    <div className="tool-workspace">
      <form className="tool-card" aria-labelledby={`${baseId}-h`} onSubmit={(e) => e.preventDefault()}>
        <h2 id={`${baseId}-h`}>
          {lang === "zh" ? "底价提价 vs 匹配率下跌权衡参数" : "Price Floor vs. Fill Rate Trade-Off Inputs"}
        </h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? "调高底价往往让 eCPM 账面变好看，但只要匹配率跌幅超过盈亏平衡红线，净收入反而亏钱。"
            : "Higher manual floors lift eCPM while rejecting lower bids. Find your exact break-even match rate before changing AdMob or MAX floors."}
        </p>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "当前基线表现" : "Current Ad Unit Baseline"}</legend>
          <div className="tool-field-grid">
            <div className="tool-field">
              <label htmlFor={`${baseId}-req`}>{lang === "zh" ? "每日请求数" : "Daily Ad Requests"}</label>
              <input id={`${baseId}-req`} name="daily_req" type="text" inputMode="numeric" className="tool-input" value={dailyReq} onChange={(e) => setDailyReq(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-ecpm`}>{lang === "zh" ? "当前 eCPM ($)" : "Current eCPM ($)"}</label>
              <input id={`${baseId}-ecpm`} name="cur_ecpm" type="text" inputMode="decimal" className="tool-input" value={curEcpm} onChange={(e) => setCurEcpm(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-match`}>{lang === "zh" ? "当前匹配率 (%)" : "Current Match Rate (%)"}</label>
              <input id={`${baseId}-match`} name="cur_match" type="text" inputMode="decimal" className="tool-input" value={curMatch} onChange={(e) => setCurMatch(e.target.value)} />
            </div>
            <div className="tool-field">
              <label htmlFor={`${baseId}-show`}>{lang === "zh" ? "当前展示率 (%)" : "Current Show Rate (%)"}</label>
              <input id={`${baseId}-show`} name="show_rate" type="text" inputMode="decimal" className="tool-input" value={showRate} onChange={(e) => setShowRate(e.target.value)} />
            </div>
          </div>
        </fieldset>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "模拟底价调整冲击" : "Simulated Floor Change"}</legend>
          <div className="tool-field" style={{ marginBottom: 14 }}>
            <label htmlFor={`${baseId}-lift`}>
              {lang === "zh" ? `预期 eCPM 涨幅：+${liftPct}%（升至 $${res.projectedEcpm.toFixed(2)}）` : `Expected eCPM Lift: +${liftPct}% (to $${res.projectedEcpm.toFixed(2)})`}
            </label>
            <input
              id={`${baseId}-lift`}
              type="range"
              min={0}
              max={80}
              step={1}
              className="tool-range"
              value={liftPct}
              onChange={(e) => setLiftPct(Number(e.target.value))}
            />
          </div>
          <div className="tool-field">
            <label htmlFor={`${baseId}-drop`}>
              {lang === "zh"
                ? `预期匹配率相对跌幅：-${matchDropPct}%（降至 ${res.projectedMatchRatePct.toFixed(1)}%）`
                : `Expected Relative Match Rate Drop: -${matchDropPct}% (to ${res.projectedMatchRatePct.toFixed(1)}%)`}
            </label>
            <input
              id={`${baseId}-drop`}
              type="range"
              min={0}
              max={70}
              step={1}
              className="tool-range"
              value={matchDropPct}
              onChange={(e) => setMatchDropPct(Number(e.target.value))}
            />
          </div>
        </fieldset>
      </form>

      <div className="tool-card tool-card-dark" aria-live="polite" role="status">
        <h2>{lang === "zh" ? "净收入盈亏平衡模拟结果" : "Break-Even & Net Revenue Simulation"}</h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? `当 eCPM 涨 +${liftPct}% 时，匹配率相对跌幅绝不能超过 ${res.maxTolerableMatchDropPct.toFixed(1)}%！`
            : `For a +${liftPct}% eCPM lift, relative match rate drop cannot exceed ${res.maxTolerableMatchDropPct.toFixed(1)}%.`}
        </p>

        <div className="kpi-grid-2x2">
          <div className={`kpi-tile ${res.verdict === "profitable" ? "kpi-tile-primary" : res.verdict === "loss" ? "kpi-tile-alert" : ""}`}>
            <span>{lang === "zh" ? "净月收入变化 (30 天)" : "Monthly Net Impact (30d)"}</span>
            <strong>
              {res.monthlyDeltaUsd >= 0 ? "+" : "-"}${Math.abs(res.monthlyDeltaUsd).toLocaleString("en-US", { maximumFractionDigits: 0 })}
            </strong>
            <small>
              {res.deltaPct >= 0 ? "+" : ""}
              {res.deltaPct.toFixed(1)}% ({res.dailyDeltaUsd >= 0 ? "+" : "-"}${Math.abs(res.dailyDeltaUsd).toFixed(2)}/day)
            </small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "最低保本匹配率红线" : "Break-Even Match Rate"}</span>
            <strong>{res.breakEvenMatchRatePct.toFixed(1)}%</strong>
            <small>
              {lang === "zh"
                ? `最大可容忍跌幅: -${res.maxTolerableMatchDropPct.toFixed(1)}%`
                : `Max tolerable drop: -${res.maxTolerableMatchDropPct.toFixed(1)}%`}
            </small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "调前日收入" : "Current Daily Revenue"}</span>
            <strong>${res.currentDailyRevenue.toFixed(2)}</strong>
            <small>eCPM ${num(curEcpm, 9.5).toFixed(2)} · Match {num(curMatch, 85).toFixed(0)}%</small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "调后预计日收入" : "Projected Daily Revenue"}</span>
            <strong>${res.projectedDailyRevenue.toFixed(2)}</strong>
            <small>eCPM ${res.projectedEcpm.toFixed(2)} · Match {res.projectedMatchRatePct.toFixed(1)}%</small>
          </div>
        </div>

        <div className="verdict-box">
          <strong>{lang === "zh" ? "策略判定：" : "Verdict: "}</strong>
          {res.verdict === "loss"
            ? lang === "zh"
              ? `净亏损 ${res.deltaPct.toFixed(1)}%！虽然账面 eCPM 涨了 +${liftPct}%，但匹配率掉得太狠，建议立即降低底价或切换为动态底价（All prices / Bidding）。`
              : `Net revenue LOSS (${res.deltaPct.toFixed(1)}%). Even though eCPM rises +${liftPct}%, lost fill destroys more dollars than the higher clearing price adds. Lower the floor or switch to automated bidding.`
            : res.verdict === "profitable"
              ? lang === "zh"
                ? `正向增益 +${res.deltaPct.toFixed(1)}%！请先在单个国家 + 单个广告单元做 7 天对照实验，严禁全局一键套用。`
                : `Net revenue GAIN (+${res.deltaPct.toFixed(1)}%). Validate on a single country + ad unit over a 7-day window and monitor rCPM (Revenue per 1,000 requests).`
              : lang === "zh"
                ? "接近盈亏平衡点（±1.5% 内），收益不明显但会增加波动风险，建议维持动态底价。"
                : "Near break-even (±1.5%). Extra fill-rate volatility rarely justifies a static floor here; keep dynamic bidding active."}
        </div>
      </div>
    </div>
  );
}
