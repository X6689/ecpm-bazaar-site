"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useLanguagePreference, type Lang } from "@/lib/language";
import { AndroidAppBanner } from "./android-app-banner";
import { ProductNav } from "./product-nav";
import { SiteFooter } from "../site-footer";

type GrowthPageFrameProps = {
  fixedLang: Lang;
  enHref?: string;
  zhHref?: string;
  breadcrumbs: { label: string; href?: string }[];
  source: string;
  children: ReactNode;
};

export function GrowthPageFrame({
  fixedLang,
  enHref,
  zhHref,
  breadcrumbs,
  source,
  children
}: GrowthPageFrameProps) {
  const [, setLangPref] = useLanguagePreference(fixedLang);

  useEffect(() => {
    document.documentElement.lang = fixedLang === "zh" ? "zh-CN" : "en";
  }, [fixedLang]);

  return (
    <main className="bazaar-page" lang={fixedLang === "zh" ? "zh-CN" : "en"}>
      <ProductNav
        lang={fixedLang}
        setLang={setLangPref}
        backHref={fixedLang === "zh" ? "/zh/" : "/"}
        enHref={enHref}
        zhHref={zhHref}
      />
      <div className="growth-page-shell">
        <nav className="growth-breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              {idx > 0 ? <span aria-hidden="true">/</span> : null}
              {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span>{crumb.label}</span>}
            </span>
          ))}
        </nav>

        {children}

        <AndroidAppBanner lang={fixedLang} source={source} compact />
      </div>
      <SiteFooter lang={fixedLang} />
    </main>
  );
}
