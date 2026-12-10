import { existsSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

const SITE_ORIGIN = "https://ecpmbazaar.com";
const LASTMOD = "2026-12-10";
const OUT_DIR = join(process.cwd(), "out");

function walkHtmlRoutes(dir: string, acc: string[] = []): string[] {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    const st = statSync(abs);
    if (st.isDirectory()) {
      if (entry === "_next" || entry === "demo-data") continue;
      walkHtmlRoutes(abs, acc);
    } else if (entry === "index.html") {
      const relDir = relative(OUT_DIR, dir).replaceAll("\\", "/");
      const route = relDir === "" ? "/" : `/${relDir}/`;
      if (route !== "/404/" && !route.startsWith("/_not-found")) {
        acc.push(route);
      }
    }
  }
  return acc;
}

function priorityFor(route: string): string {
  if (route === "/" || route === "/zh/") return "1.0";
  if (route === "/tools/" || route === "/ecpm-benchmarks/" || route === "/zh/tools/" || route === "/zh/ecpm-benchmarks/") {
    return "0.95";
  }
  if (route.startsWith("/tools/") || route.startsWith("/zh/tools/") || route === "/demo/" || route === "/learn/january-ecpm-drop-2027/") {
    return "0.9";
  }
  if (route.startsWith("/ecpm-benchmarks/") || route.startsWith("/zh/ecpm-benchmarks/") || route.startsWith("/learn/") || route.startsWith("/zh/learn/")) {
    return "0.85";
  }
  if (route === "/templates/" || route === "/cases/" || route === "/method/" || route === "/faq/") {
    return "0.8";
  }
  return "0.7";
}

function main() {
  if (!existsSync(OUT_DIR)) {
    throw new Error("out/ directory does not exist. Run next build first.");
  }

  const routes = Array.from(new Set(walkHtmlRoutes(OUT_DIR))).sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });

  const routeSet = new Set(routes);
  const urlEntries = routes.map((route) => {
    const loc = `${SITE_ORIGIN}${route}`;
    const priority = priorityFor(route);
    const changefreq = route === "/" || route.includes("benchmarks") || route.includes("tools") ? "weekly" : "monthly";

    // Build bidirectional hreflang alternates when matching EN/ZH counterpart exists
    const altLinks: string[] = [];
    if (route.startsWith("/zh/")) {
      const enCounterpart = route === "/zh/" ? "/" : route.replace(/^\/zh/, "");
      if (routeSet.has(enCounterpart)) {
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="en" href="${SITE_ORIGIN}${enCounterpart}"/>`);
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${loc}"/>`);
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_ORIGIN}${enCounterpart}"/>`);
      }
    } else {
      const zhCounterpart = route === "/" ? "/zh/" : `/zh${route}`;
      if (routeSet.has(zhCounterpart)) {
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="en" href="${loc}"/>`);
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${SITE_ORIGIN}${zhCounterpart}"/>`);
        altLinks.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}"/>`);
      }
    }

    return [
      "  <url>",
      `    <loc>${loc}</loc>`,
      `    <lastmod>${LASTMOD}</lastmod>`,
      `    <changefreq>${changefreq}</changefreq>`,
      `    <priority>${priority}</priority>`,
      ...altLinks,
      "  </url>"
    ].join("\n");
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlEntries,
    "</urlset>",
    ""
  ].join("\n");

  writeFileSync(join(process.cwd(), "public/sitemap.xml"), xml, "utf8");
  writeFileSync(join(OUT_DIR, "sitemap.xml"), xml, "utf8");
  console.log(`Generated sitemap.xml with ${routes.length} canonical URLs (lastmod=${LASTMOD}).`);
}

main();
