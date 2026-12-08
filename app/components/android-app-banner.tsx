"use client";

import { ArrowUpRight, ShieldCheck, Smartphone } from "lucide-react";
import type { Lang } from "@/lib/language";
import { googlePlayUtmUrl } from "@/lib/site-contact";
import { trackEvent } from "@/lib/validation-events";

type AndroidAppBannerProps = {
  lang?: Lang;
  source?: string;
  compact?: boolean;
};

const copy = {
  en: {
    badge: "Offline Android Companion",
    title: "Diagnose AdMob & mediation CSV shifts offline on Android",
    text: "Keep eCPM Bazaar: CSV Analyzer on your phone. Compare two exported CSV reports locally with zero account login, zero API keys, and zero server uploads.",
    cta: "Get on Google Play",
    chips: ["100% local on device", "No account login", "Free on Google Play"]
  },
  zh: {
    badge: "Android 离线伴侣应用",
    title: "在手机上离线诊断 AdMob / 聚合平台广告收入变化",
    text: "安装 eCPM Bazaar: CSV Analyzer 官方 Android 应用：本地对比两份导出的广告报表，无需登录账号、无需 API Key、数据不离设备。",
    cta: "前往 Google Play 下载",
    chips: ["100% 本机离线解析", "无需账号登录", "Google Play 免费下载"]
  }
} as const;

export function AndroidAppBanner({ lang = "en", source = "content-banner", compact = false }: AndroidAppBannerProps) {
  const t = copy[lang];
  const href = googlePlayUtmUrl(source);

  return (
    <aside className={`app-companion-banner${compact ? " is-compact" : ""}`} aria-label={t.badge}>
      <div className="app-companion-copy">
        <p className="app-companion-badge">
          <Smartphone size={15} aria-hidden="true" />
          {t.badge}
        </p>
        <h3>{t.title}</h3>
        <p>{t.text}</p>
        <div className="app-companion-chips">
          {t.chips.map((chip) => (
            <span key={chip}>
              <ShieldCheck size={14} aria-hidden="true" />
              {chip}
            </span>
          ))}
        </div>
      </div>
      <a
        className="bazaar-button bazaar-button-primary app-companion-cta"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("android_app_cta_clicked", { page_path: source })}
      >
        {t.cta}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </aside>
  );
}
