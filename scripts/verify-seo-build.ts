import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const OUT_DIR = join(process.cwd(), "out");

function walkHtmlFiles(dir: string, acc: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const abs = join(dir, entry);
    const st = statSync(abs);
    if (st.isDirectory()) {
      if (entry === "_next") continue;
      walkHtmlFiles(abs, acc);
    } else if (entry === "index.html") {
      acc.push(abs);
    }
  }
  return acc;
}

function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const sitemapPath = join(OUT_DIR, "sitemap.xml");
  if (!existsSync(sitemapPath)) {
    throw new Error("Missing out/sitemap.xml");
  }
  const sitemapXml = readFileSync(sitemapPath, "utf8");
  const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1]);

  if (!existsSync(join(OUT_DIR, "llms.txt"))) {
    errors.push("Missing out/llms.txt");
  }
  if (!existsSync(join(OUT_DIR, "CNAME"))) {
    errors.push("Missing out/CNAME");
  }

  let totalJsonLd = 0;
  let totalInternalLinks = 0;
  let preloadLeakCount = 0;
  let hreflangPages = 0;

  const htmlFiles = walkHtmlFiles(OUT_DIR);
  for (const file of htmlFiles) {
    const relDir = relative(OUT_DIR, join(file, "..")).replaceAll("\\", "/");
    const route = relDir === "" ? "/" : `/${relDir}/`;
    if (route === "/404/" || route.startsWith("/_not-found")) continue;

    const html = readFileSync(file, "utf8");

    // 1. Check no whatisnew.today preload leak
    if (/<link[^>]+rel="preload"[^>]+whatisnew\.today/i.test(html)) {
      preloadLeakCount += 1;
      errors.push(`Preload leak of whatisnew.today in ${route}`);
    }

    // 2. Check canonical + title + meta desc
    if (!/<title>[^<]+<\/title>/i.test(html)) {
      errors.push(`Missing <title> on ${route}`);
    }
    if (!/<meta[^>]+name="description"[^>]+content="[^"]+"/i.test(html)) {
      errors.push(`Missing meta description on ${route}`);
    }
    if (!/<link[^>]+rel="canonical"[^>]+href="https:\/\/ecpmbazaar\.com/i.test(html)) {
      errors.push(`Missing canonical link on ${route}`);
    }

    // 3. Validate JSON-LD blocks
    const ldMatches = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
    if (ldMatches.length === 0) {
      errors.push(`Zero JSON-LD blocks on ${route}`);
    }
    for (const m of ldMatches) {
      try {
        const parsed = JSON.parse(m[1]) as Record<string, unknown>;
        totalJsonLd += 1;
        if (parsed["@type"] === "Dataset") {
          const desc = typeof parsed.description === "string" ? parsed.description : "";
          if (desc.length < 60 || desc.length > 5000) {
            errors.push(`Invalid Dataset description length (${desc.length} chars, must be 50-5000) on ${route}`);
          }
        }
      } catch (ex) {
        errors.push(`Invalid JSON-LD on ${route}: ${(ex as Error).message}`);
      }
    }

    // 4. Count hreflang
    if (/hrefLang="zh-Hans"|hreflang="zh-Hans"/i.test(html)) {
      hreflangPages += 1;
    }

    // 5. Verify internal links resolve to exported files
    const hrefMatches = Array.from(html.matchAll(/href="(\/[^"#?]*)/g), (m) => m[1]);
    for (const rawHref of hrefMatches) {
      if (rawHref.startsWith("/_next/") || rawHref.startsWith("/templates/") && rawHref.endsWith(".csv")) continue;
      if (rawHref.endsWith(".png") || rawHref.endsWith(".svg") || rawHref.endsWith(".xml") || rawHref.endsWith(".txt") || rawHref.endsWith(".ico")) {
        const assetPath = join(OUT_DIR, rawHref.replace(/^\//, ""));
        if (!existsSync(assetPath)) {
          errors.push(`Broken static asset link ${rawHref} on ${route}`);
        }
        continue;
      }
      totalInternalLinks += 1;
      const cleanPath = rawHref.replace(/^\//, "").replace(/\/$/, "");
      const targetHtml = cleanPath === "" ? join(OUT_DIR, "index.html") : join(OUT_DIR, cleanPath, "index.html");
      if (!existsSync(targetHtml)) {
        errors.push(`Broken internal link ${rawHref} on ${route}`);
      }
    }
  }

  // Verify every sitemap URL exists
  for (const loc of sitemapLocs) {
    const path = loc.replace("https://ecpmbazaar.com", "").replace(/^\//, "").replace(/\/$/, "");
    const target = path === "" ? join(OUT_DIR, "index.html") : join(OUT_DIR, path, "index.html");
    if (!existsSync(target)) {
      errors.push(`Sitemap URL missing from out/: ${loc}`);
    }
  }

  console.log("========================================");
  console.log(`SEO BUILD VERIFICATION SUMMARY`);
  console.log(`Exported Canonical Routes: ${sitemapLocs.length}`);
  console.log(`Total JSON-LD Blocks Verified: ${totalJsonLd}`);
  console.log(`Total Internal Links Verified: ${totalInternalLinks}`);
  console.log(`Bilingual hreflang Pages: ${hreflangPages}`);
  console.log(`Third-Party Preload Leaks: ${preloadLeakCount}`);
  console.log(`Errors: ${errors.length} | Warnings: ${warnings.length}`);
  console.log("========================================");

  if (errors.length > 0) {
    for (const err of errors.slice(0, 30)) {
      console.error("ERROR:", err);
    }
    process.exit(1);
  }
}

main();
