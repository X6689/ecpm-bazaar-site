import type { Metadata } from "next";

export const siteUrl = new URL("https://ecpmbazaar.com");

export const siteTitle = "eCPM Bazaar | 2027 eCPM Benchmarks, Ad Revenue Calculators & Drop Diagnostics";

export const siteDescription =
  "Free 2027 mobile ad eCPM benchmarks (50 countries), zero-CSV revenue drop decomposer, ARPDAU & floor simulators, app-ads.txt validator, and offline CSV diagnosis for AdMob, AppLovin MAX, Unity LevelPlay, and TopOn.";

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 675,
  alt: "eCPM Bazaar: 2027 mobile ad eCPM benchmarks, free monetization calculators, and ad revenue drop diagnostics."
};

export type PageMetadataOptions = {
  lang?: "en" | "zh";
  enPath?: `/${string}`;
  zhPath?: `/${string}`;
  keywords?: string[];
  type?: "website" | "article";
};

export function pageMetadata(
  title: string,
  description: string,
  path: `/${string}`,
  options: PageMetadataOptions = {}
): Metadata {
  const canonical = new URL(path, siteUrl).toString();
  const socialTitle = title.includes("eCPM Bazaar") ? title : `${title} | eCPM Bazaar`;
  const languages: Record<string, string> = {};

  if (options.enPath) {
    const enUrl = new URL(options.enPath, siteUrl).toString();
    languages["en"] = enUrl;
    languages["x-default"] = enUrl;
  }
  if (options.zhPath) {
    languages["zh-Hans"] = new URL(options.zhPath, siteUrl).toString();
  }

  return {
    title,
    description,
    ...(options.keywords ? { keywords: options.keywords } : {}),
    alternates: {
      canonical,
      ...(Object.keys(languages).length > 0 ? { languages } : {})
    },
    openGraph: {
      type: options.type ?? "website",
      locale: options.lang === "zh" ? "zh_CN" : "en_US",
      url: canonical,
      siteName: "eCPM Bazaar",
      title: socialTitle,
      description,
      images: [ogImage]
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage.url]
    }
  };
}
