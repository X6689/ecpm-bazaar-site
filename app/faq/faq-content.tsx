"use client";

import { useEffect, useState } from "react";
import { ChevronDown, CircleHelp, Mail } from "lucide-react";
import { FAQ_ITEMS, type FaqItem } from "@/lib/faq-data";
import { useLanguagePreference } from "@/lib/language";
import { AndroidAppBanner } from "../components/android-app-banner";
import { ProductNav } from "../components/product-nav";
import { SiteFooter } from "../site-footer";

const categories = ["All", "Getting started", "2027 eCPM & Tools", "CSV and fields", "Diagnosis method", "Privacy and safety", "Free diagnosis"] as const;

// Note: The public workflow supports only sample data and anonymized CSV rows.
export function FaqContent() {
  const [lang, setLang] = useLanguagePreference("en");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("All");
  const [openItems, setOpenItems] = useState<string[]>(FAQ_ITEMS.map((item) => item.id));
  const visible = activeCategory === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    const matched = FAQ_ITEMS.find((item) => item.id === id);
    if (matched) {
      setActiveCategory("All");
      setOpenItems((current) => (current.includes(id) ? current : [...current, id]));
    }
  }, []);

  function toggle(item: FaqItem) {
    setOpenItems((current) => (current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id]));
    window.history.replaceState(null, "", `#${item.id}`);
  }

  return (
    <main className="bazaar-page bazaar-resource-page bazaar-faq-page" lang={lang === "zh" ? "zh-CN" : "en"}>
      <ProductNav lang={lang} setLang={setLang} backHref="/" compact />
      <section className="faq-data-hero bazaar-container">
        <p className="bazaar-eyebrow">
          <CircleHelp size={16} aria-hidden="true" />
          FAQ · 15 Answers
        </p>
        <h1>Mobile Ad Revenue Diagnosis &amp; 2027 eCPM FAQ</h1>
        <p>
          Everything you need to know about browser-local CSV diagnosis, 4-factor attribution, 2027 eCPM benchmarks,
          data anonymization, and the offline Android companion app. The current public workflow supports only sample
          data and anonymized CSV rows; account connections, API integrations, and automatic sync are not available.
        </p>
      </section>
      <section className="faq-workspace">
        <nav className="faq-category-nav" aria-label="FAQ categories">
          {categories.map((category) => (
            <button
              aria-current={activeCategory === category ? "page" : undefined}
              className={activeCategory === category ? "is-active" : ""}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </nav>
        <div className="faq-accordion-list">
          <p className="chapter-eyebrow">{activeCategory}</p>
          {visible.map((item) => {
            const expanded = openItems.includes(item.id);
            return (
              <article className="faq-accordion-item" id={item.id} key={item.id}>
                <h2>
                  <button aria-controls={`${item.id}-answer`} aria-expanded={expanded} onClick={() => toggle(item)} type="button">
                    <span>{item.question}</span>
                    <ChevronDown className={expanded ? "is-open" : ""} size={20} aria-hidden="true" />
                  </button>
                </h2>
                <div hidden={!expanded} id={`${item.id}-answer`}>
                  <p>{item.answer}</p>
                  {item.link ? (
                    <a
                      href={item.link.href}
                      target={item.link.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    >
                      {item.link.label}
                    </a>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="bazaar-container" style={{ marginBlock: "24px 36px" }}>
        <AndroidAppBanner lang={lang} source="faq-page" compact />
      </section>
      <section className="faq-final-note bazaar-container">
        <Mail size={22} aria-hidden="true" />
        <div>
          <h2>Still unsure which signal moved first?</h2>
          <p>Run the 3-second 4-Factor Drop Decomposer or test the CSV Diagnoser with sample data.</p>
        </div>
        <a className="bazaar-button bazaar-button-primary" href="/tools/revenue-drop-decomposer/">
          Open Drop Decomposer
        </a>
      </section>
      <SiteFooter lang={lang} />
    </main>
  );
}
