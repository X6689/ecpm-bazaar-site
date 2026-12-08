import type { Metadata } from "next";
import { mobileAppSchema, organizationSchema, websiteSchema } from "@/lib/jsonld";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site-metadata";
import { JsonLd } from "./components/json-ld";
import "./globals.css";
import "./visual-system.css";
import "./resource-visuals.css";
import "./method-visuals.css";
import "./learn-visuals.css";
import "./faq-visuals.css";
import "./product-pages.css";
import "./seo-growth-2027.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: "%s | eCPM Bazaar"
  },
  description: siteDescription,
  applicationName: "eCPM Bazaar",
  authors: [{ name: "Xia Yu", url: siteUrl }],
  creator: "Xia Yu",
  publisher: "eCPM Bazaar",
  keywords: [
    "2027 eCPM benchmarks",
    "mobile ad revenue calculator",
    "eCPM calculator",
    "ARPDAU calculator",
    "AdMob eCPM by country",
    "why did my AdMob revenue drop",
    "app-ads.txt validator",
    "AppLovin MAX",
    "Unity LevelPlay",
    "TopOn",
    "fill rate",
    "mobile game monetization"
  ],
  alternates: {
    canonical: new URL("/", siteUrl).toString(),
    languages: {
      en: new URL("/", siteUrl).toString(),
      "zh-Hans": new URL("/zh/", siteUrl).toString(),
      "x-default": new URL("/", siteUrl).toString()
    }
  },
  openGraph: {
    type: "website",
    url: new URL("/", siteUrl).toString(),
    siteName: "eCPM Bazaar",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 675,
        alt: "eCPM Bazaar: 2027 mobile ad eCPM benchmarks, free monetization calculators, and ad revenue drop diagnostics."
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema(), mobileAppSchema()]} />
        {children}
      </body>
    </html>
  );
}
