"use client";

import { ArrowUpRight, ChevronLeft } from "lucide-react";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/language";

type ProductNavProps = {
  lang: Lang;
  setLang: (next: Lang) => void;
  backHref?: string;
  compact?: boolean;
  enHref?: string;
  zhHref?: string;
};

const labels = {
  en: {
    home: "eCPM Bazaar",
    subline: "2027 eCPM & Drop Diagnostics",
    back: "Back to home",
    tools: "Free Tools",
    benchmarks: "2027 eCPM",
    demo: "CSV Diagnoser",
    templates: "Templates",
    learn: "Guides",
    free: "Free diagnosis",
    language: "Language"
  },
  zh: {
    home: "eCPM Bazaar",
    subline: "2027 eCPM 基准与变现诊断",
    back: "返回首页",
    tools: "免费工具",
    benchmarks: "2027 eCPM",
    demo: "CSV 诊断",
    templates: "CSV 模板",
    learn: "排查指南",
    free: "免费人工诊断",
    language: "语言"
  }
} as const;

export function ProductNav({
  lang,
  setLang,
  backHref,
  compact = false,
  enHref,
  zhHref
}: ProductNavProps) {
  const pathname = usePathname() || "/";
  const t = labels[lang];
  const resolvedBackHref = backHref ?? (lang === "zh" ? "/zh/" : "/");
  const isZhRoute = pathname.startsWith("/zh");

  const navItems =
    lang === "zh"
      ? [
          { label: t.tools, href: "/zh/tools/" },
          { label: t.benchmarks, href: "/zh/ecpm-benchmarks/" },
          { label: t.demo, href: "/demo/" },
          { label: t.learn, href: "/zh/learn/" },
          ...(!compact ? [{ label: t.templates, href: "/templates/" }] : [])
        ]
      : [
          { label: t.tools, href: "/tools/" },
          { label: t.benchmarks, href: "/ecpm-benchmarks/" },
          { label: t.demo, href: "/demo/" },
          { label: t.learn, href: "/learn/" },
          ...(!compact ? [{ label: t.templates, href: "/templates/" }] : [])
        ];

  function isCurrent(href: string) {
    const normPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    const normHref = href.endsWith("/") ? href : `${href}/`;
    return normPath === normHref;
  }

  function handleSwitch(next: Lang) {
    setLang(next);
    if (next === "zh" && zhHref && !isZhRoute) {
      window.location.href = zhHref;
      return;
    }
    if (next === "en" && enHref && isZhRoute) {
      window.location.href = enHref;
      return;
    }
    if (next === "zh" && pathname === "/") {
      window.location.href = "/zh/";
      return;
    }
    if (next === "en" && pathname === "/zh/") {
      window.location.href = "/";
    }
  }

  return (
    <header className={`bazaar-nav${compact ? " bazaar-nav-compact" : ""}`}>
      <a
        className="bazaar-brand"
        href={resolvedBackHref}
        aria-label={resolvedBackHref === "/" || resolvedBackHref === "/zh/" ? t.home : t.back}
      >
        {resolvedBackHref === "/" || resolvedBackHref === "/zh/" ? (
          <span className="bazaar-brand-mark">EB</span>
        ) : (
          <ChevronLeft size={19} aria-hidden="true" />
        )}
        <span>
          <strong>{t.home}</strong>
          <small>{t.subline}</small>
        </span>
      </a>

      <div className="bazaar-nav-right">
        <nav className="bazaar-nav-links" aria-label="Product navigation">
          {navItems.map((item) => (
            <a
              href={item.href}
              key={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="bazaar-language-switch" aria-label={t.language}>
          {zhHref ? (
            <a
              href={zhHref}
              className={lang === "zh" ? "is-active" : ""}
              aria-current={lang === "zh" ? "true" : undefined}
              onClick={() => setLang("zh")}
            >
              中文
            </a>
          ) : (
            <button
              aria-pressed={lang === "zh"}
              className={lang === "zh" ? "is-active" : ""}
              type="button"
              onClick={() => handleSwitch("zh")}
            >
              中文
            </button>
          )}
          {enHref ? (
            <a
              href={enHref}
              className={lang === "en" ? "is-active" : ""}
              aria-current={lang === "en" ? "true" : undefined}
              onClick={() => setLang("en")}
            >
              EN
            </a>
          ) : (
            <button
              aria-pressed={lang === "en"}
              className={lang === "en" ? "is-active" : ""}
              type="button"
              onClick={() => handleSwitch("en")}
            >
              EN
            </button>
          )}
        </div>
        <a className="bazaar-nav-cta" href="/free-diagnosis/">
          {t.free}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
