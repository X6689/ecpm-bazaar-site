"use client";

import { useId, useMemo, useState } from "react";
import { AlertTriangle, Check, CheckCircle2, Copy, XCircle } from "lucide-react";
import { writeClipboardText } from "@/lib/clipboard";
import type { Lang } from "@/lib/language";
import { validateAppAdsTxt } from "@/lib/monetization-math";

const SAMPLE_APP_ADS = `# Sample mobile game app-ads.txt (replace placeholder IDs with your real publisher IDs)
google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0
applovin.com, 00000000000000000000000000000000, DIRECT
unity3d.com, 0000000, DIRECT, 96c0f76c6e1b46a3
ironsrc.com, 000000, DIRECT, c4c977c2f01d7a47
facebook.com, 000000000000000, DIRECT, c3e20eee3f780d68
vungle.com, 000000000000000000000000, DIRECT
mintegral.com, 000000, DIRECT
pangleglobal.com, 000000, DIRECT`;

const NETWORK_SNIPPETS: { id: string; name: string; line: string }[] = [
  { id: "admob", name: "Google AdMob", line: "google.com, pub-YOUR_PUB_ID, DIRECT, f08c47fec0942fa0" },
  { id: "max", name: "AppLovin MAX", line: "applovin.com, YOUR_APPLOVIN_ID, DIRECT" },
  { id: "unity", name: "Unity Ads", line: "unity3d.com, YOUR_UNITY_GAME_ID, DIRECT, 96c0f76c6e1b46a3" },
  { id: "levelplay", name: "Unity LevelPlay / ironSource", line: "ironsrc.com, YOUR_IRONSRC_ID, DIRECT, c4c977c2f01d7a47" },
  { id: "meta", name: "Meta Audience Network", line: "facebook.com, YOUR_META_ID, DIRECT, c3e20eee3f780d68" },
  { id: "liftoff", name: "Liftoff / Vungle", line: "vungle.com, YOUR_VUNGLE_ID, DIRECT" },
  { id: "mintegral", name: "Mintegral", line: "mintegral.com, YOUR_MINTEGRAL_ID, DIRECT" },
  { id: "pangle", name: "Pangle", line: "pangleglobal.com, YOUR_PANGLE_ID, DIRECT" }
];

export function AppAdsTxtValidatorWidget({ lang = "en" }: { lang?: Lang }) {
  const baseId = useId();
  const [rawText, setRawText] = useState(SAMPLE_APP_ADS);
  const [selectedNetworks, setSelectedNetworks] = useState<string[]>(["admob", "max", "unity", "mintegral"]);
  const [copied, setCopied] = useState(false);

  const report = useMemo(() => validateAppAdsTxt(rawText), [rawText]);

  function toggleNetwork(id: string) {
    setSelectedNetworks((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function applyGenerated() {
    const header = "# Generated with eCPM Bazaar app-ads.txt Validator — replace YOUR_* placeholders before uploading to your root domain";
    const lines = NETWORK_SNIPPETS.filter((n) => selectedNetworks.includes(n.id)).map((n) => n.line);
    setRawText([header, ...lines].join("\n"));
  }

  async function handleCopy() {
    await writeClipboardText(rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="tool-workspace">
      <form className="tool-card" aria-labelledby={`${baseId}-h`} onSubmit={(e) => e.preventDefault()}>
        <h2 id={`${baseId}-h`}>
          {lang === "zh" ? "粘贴 app-ads.txt 本地校验或一键生成模板" : "Paste app-ads.txt to Validate or Generate"}
        </h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? "100% 浏览器本地校验 IAB 规范：检查字段数、域名格式、DIRECT/RESELLER 大小写、重复行与 Google TAG ID（f08c47fec0942fa0）。"
            : "100% browser-local IAB Tech Lab syntax checker: catches field errors, duplicate entries, invalid URLs, and missing Google TAG IDs."}
        </p>

        <fieldset className="tool-fieldset">
          <legend>{lang === "zh" ? "一键生成主流聚合模板" : "Quick Template Generator"}</legend>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 12 }}>
            {NETWORK_SNIPPETS.map((n) => (
              <label key={n.id} className="tool-radio-option" style={{ minHeight: 38, padding: "5px 11px", fontSize: "0.84rem" }}>
                <input
                  type="checkbox"
                  checked={selectedNetworks.includes(n.id)}
                  onChange={() => toggleNetwork(n.id)}
                  style={{ accentColor: "#2563eb" }}
                />
                <span>{n.name}</span>
              </label>
            ))}
          </div>
          <button type="button" className="growth-btn growth-btn-sm" onClick={applyGenerated}>
            {lang === "zh" ? "填充所选平台模板" : "Generate Selected Template"}
          </button>
        </fieldset>

        <div className="tool-field" style={{ marginBottom: 14 }}>
          <label htmlFor={`${baseId}-ta`}>{lang === "zh" ? "app-ads.txt 内容" : "app-ads.txt Contents"}</label>
          <textarea
            id={`${baseId}-ta`}
            name="app_ads_txt"
            className="tool-textarea"
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="none"
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
          />
        </div>

        <div className="tool-preset-bar">
          <button type="button" className="growth-btn growth-btn-primary" onClick={handleCopy}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
            {copied ? (lang === "zh" ? "已复制文本" : "Copied") : lang === "zh" ? "复制 app-ads.txt" : "Copy app-ads.txt"}
          </button>
          <button type="button" className="growth-btn" onClick={() => setRawText(SAMPLE_APP_ADS)}>
            {lang === "zh" ? "载入标准样例" : "Load Sample"}
          </button>
        </div>
      </form>

      <div className="tool-card tool-card-dark" aria-live="polite" role="status">
        <h2>{lang === "zh" ? "IAB 规范校验报告" : "IAB Compliance Validation Report"}</h2>
        <p className="tool-subtitle">
          {lang === "zh"
            ? `已解析 ${report.totalLines} 行 · 有效声明 ${report.validEntries} 条 · 错误 ${report.errorCount} · 警告 ${report.warningCount}`
            : `Scanned ${report.totalLines} lines · ${report.validEntries} valid entries · ${report.errorCount} errors · ${report.warningCount} warnings`}
        </p>

        <div className="kpi-grid-2x2">
          <div className={`kpi-tile ${report.errorCount === 0 ? "kpi-tile-primary" : "kpi-tile-alert"}`}>
            <span>{lang === "zh" ? "校验状态" : "Syntax Status"}</span>
            <strong>{report.errorCount === 0 ? (lang === "zh" ? "通过" : "Valid") : `${report.errorCount} Errors`}</strong>
            <small>{report.warningCount} warnings · {report.duplicateCount} duplicates</small>
          </div>
          <div className="kpi-tile">
            <span>{lang === "zh" ? "识别到的主流平台" : "Detected Ad Networks"}</span>
            <strong>{report.detectedNetworks.length}</strong>
            <small>{report.detectedNetworks.slice(0, 4).join(", ") || "None detected"}</small>
          </div>
        </div>

        {report.issues.length === 0 ? (
          <div className="verdict-box" style={{ background: "rgba(16, 185, 129, 0.16)", borderColor: "rgba(52, 211, 153, 0.5)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, color: "#6ee7b7", marginBottom: 6 }}>
              <CheckCircle2 size={18} aria-hidden="true" />
              {lang === "zh" ? "未发现语法错误或重复行！" : "Zero syntax errors or duplicate lines detected!"}
            </div>
            <p style={{ margin: 0 }}>
              {lang === "zh"
                ? "请将文件部署在开发者官网根目录 https://yourdomain.com/app-ads.txt，并确保 Google Play / App Store 商店页填写的开发者网址与此根域一致。"
                : "Host this file at https://yourdomain.com/app-ads.txt and ensure the Developer Website URL in Google Play Console & App Store Connect matches that exact domain."}
            </p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10, maxHeight: 340, overflowY: "auto" }}>
            {report.issues.map((issue, idx) => (
              <div
                key={`${issue.lineNumber}-${idx}`}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  background: issue.severity === "error" ? "rgba(239,68,68,0.16)" : "rgba(245,158,11,0.16)",
                  border: `1px solid ${issue.severity === "error" ? "rgba(248,113,113,0.45)" : "rgba(251,191,36,0.45)"}`,
                  fontSize: "0.86rem"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, marginBottom: 3 }}>
                  {issue.severity === "error" ? (
                    <XCircle size={15} color="#fca5a5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle size={15} color="#fcd34d" aria-hidden="true" />
                  )}
                  <span>
                    Line {issue.lineNumber} · {issue.code}
                  </span>
                </div>
                <div style={{ color: "#e2e8f0" }}>{issue.message}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
