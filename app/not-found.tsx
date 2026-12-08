import type { Metadata } from "next";
import { ArrowLeft, BarChart3, Calculator, Play, SearchX } from "lucide-react";
import { SiteFooter } from "./site-footer";

export const metadata: Metadata = {
  title: "Page Not Found | eCPM Bazaar",
  robots: { index: false, follow: true }
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <section className="not-found-panel" aria-labelledby="not-found-title">
        <p className="eyebrow">
          <SearchX size={16} aria-hidden="true" />
          404 · Page not found
        </p>
        <h1 id="not-found-title">This eCPM Bazaar page is not available.</h1>
        <p>
          Explore our 2027 global eCPM benchmarks, free ad monetization calculators, or browser-only CSV revenue drop
          diagnoser below.
        </p>
        <div className="not-found-actions">
          <a className="primary-action" href="/tools/">
            <Calculator size={18} aria-hidden="true" />
            Free Ad Tools
          </a>
          <a className="secondary-action" href="/ecpm-benchmarks/">
            <BarChart3 size={18} aria-hidden="true" />
            2027 eCPM Index
          </a>
          <a className="secondary-action" href="/demo/">
            <Play size={18} aria-hidden="true" />
            CSV Diagnoser
          </a>
          <a className="ghost-action" href="/">
            <ArrowLeft size={17} aria-hidden="true" />
            Back home
          </a>
        </div>
      </section>
      <SiteFooter lang="en" />
    </main>
  );
}
