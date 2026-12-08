"use client";

import { ArrowUpRight, Mail, ShieldCheck, Smartphone } from "lucide-react";
import type { Lang } from "@/lib/language";
import { googlePlayUtmUrl, publicContactEmail, publicContactMailto } from "@/lib/site-contact";

type SiteFooterProps = {
  lang: Lang;
};

const copy = {
  en: {
    label: "eCPM Bazaar",
    title: "2027 mobile ad eCPM benchmarks, free calculators & drop diagnostics.",
    text:
      "Built for indie game and app teams to check 50-country 2027 eCPM ranges, decompose ad revenue drops in seconds, validate app-ads.txt, and diagnose AdMob, AppLovin MAX, Unity LevelPlay, and TopOn reports locally.",
    resources: "Tools & Benchmarks",
    trust: "Trust & Companion App",
    contact: "Contact",
    trustItems: [
      "100% browser-local tools & CSV parser",
      "Zero account login or API keys required",
      "Bilingual EN / 中文 static routes"
    ],
    appCta: "Android App on Google Play",
    links: [
      { label: "Home", href: "/" },
      { label: "Free Tools Hub", href: "/tools/" },
      { label: "2027 eCPM Benchmarks", href: "/ecpm-benchmarks/" },
      { label: "4-Factor Drop Decomposer", href: "/tools/revenue-drop-decomposer/" },
      { label: "eCPM & Revenue Calculator", href: "/tools/ecpm-calculator/" },
      { label: "app-ads.txt Validator", href: "/tools/app-ads-txt-validator/" },
      { label: "CSV Diagnoser", href: "/demo/" },
      { label: "CSV templates", href: "/templates/" },
      { label: "Diagnosis Guides", href: "/learn/" },
      { label: "Cases", href: "/cases/" },
      { label: "Method", href: "/method/" },
      { label: "FAQ", href: "/faq/" },
      { label: "Privacy", href: "/privacy/" },
      { label: "中文出海专区", href: "/zh/" }
    ],
    emailLabel: "Email",
    note: "Browser-only monetization utility. No SDK, no signup wall, no revenue guarantee."
  },
  zh: {
    label: "eCPM Bazaar",
    title: "2027 移动广告 eCPM 基准、免费变现工具与收入暴跌诊断。",
    text: "面向出海手游和独立 App 团队，提供全球 50 国 2027 eCPM 基准、免 CSV 四因子归因拆解器、底价盈亏模拟器、app-ads.txt 校验器，以及 AdMob / AppLovin MAX / Unity LevelPlay / TopOn 本地 CSV 诊断。",
    resources: "工具与基准导航",
    trust: "隐私承诺与手机伴侣",
    contact: "联系我们",
    trustItems: [
      "所有计算器与 CSV 均在浏览器本地运行",
      "无需广告账号登录或 API Key",
      "中英双语独立静态页面"
    ],
    appCta: "Google Play 下载 Android 应用",
    links: [
      { label: "中文首页", href: "/zh/" },
      { label: "免费工具合集", href: "/zh/tools/" },
      { label: "2027 全球 eCPM 基准", href: "/zh/ecpm-benchmarks/" },
      { label: "收入暴跌四因子拆解", href: "/zh/tools/revenue-drop-decomposer/" },
      { label: "eCPM 收益计算器", href: "/zh/tools/ecpm-calculator/" },
      { label: "app-ads.txt 校验器", href: "/zh/tools/app-ads-txt-validator/" },
      { label: "完整 CSV 诊断工作台", href: "/demo/" },
      { label: "CSV 模板下载", href: "/templates/" },
      { label: "中文排查指南", href: "/zh/learn/" },
      { label: "常见问题 FAQ", href: "/faq/" },
      { label: "数据安全与隐私", href: "/privacy/" },
      { label: "English Version", href: "/" }
    ],
    emailLabel: "邮箱",
    note: "纯本地变现诊断与测算工具。不接 SDK，不强制注册，也不承诺收入提升。"
  }
};

export function SiteFooter({ lang }: SiteFooterProps) {
  const t = copy[lang];

  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <p className="section-label">{t.label}</p>
          <h2>{t.title}</h2>
          <p>{t.text}</p>
        </div>

        <div className="site-footer-column">
          <h3>{t.resources}</h3>
          <nav aria-label={t.resources}>
            {t.links.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer-column">
          <h3>{t.trust}</h3>
          <div className="site-footer-trust">
            {t.trustItems.map((item) => (
              <span key={item}>
                <ShieldCheck size={15} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
          <a
            className="site-footer-play-link"
            href={googlePlayUtmUrl("site-footer")}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Smartphone size={15} aria-hidden="true" />
            <span>{t.appCta}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer-column">
          <h3>{t.contact}</h3>
          <a className="site-footer-email" href={publicContactMailto}>
            <Mail size={16} aria-hidden="true" />
            <span>{publicContactEmail}</span>
          </a>
          <p>{t.note}</p>
          <a
            href="https://whatisnew.today/p/ecpm-bazaar?ref=badge"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://whatisnew.today/badge/ecpm-bazaar.svg?theme=dark"
              alt="eCPM Bazaar on What's New Today"
              width="172"
              height="40"
              loading="lazy"
              decoding="async"
              fetchPriority="low"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
