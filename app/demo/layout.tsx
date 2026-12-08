import type { Metadata } from "next";
import type { ReactNode } from "react";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { JsonLd } from "../components/json-ld";

export const metadata: Metadata = pageMetadata(
  "Free Mobile Ad Revenue CSV Diagnoser (AdMob, MAX, LevelPlay)",
  "Diagnose mobile ad revenue drops locally in your browser with sample data or anonymized CSV exports from AdMob, AppLovin MAX, Unity LevelPlay, and TopOn.",
  "/demo/"
);

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Bazaar Browser-Only CSV Ad Revenue Diagnoser",
            description:
              "Free local browser tool to compare two reporting periods from AdMob, AppLovin MAX, Unity LevelPlay, or TopOn CSV exports and isolate traffic, fill, country mix, placement, source, and weighted eCPM shifts.",
            path: "/demo/",
            featureList: [
              "100% browser-local CSV parsing with zero uploads",
              "Latest-day vs previous-day and 7-day comparison windows",
              "Separates traffic, match rate, fill rate, country mix, placement, source, and eCPM",
              "Built-in synthetic sample datasets for instant testing"
            ]
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/tools/" },
            { name: "CSV Revenue Drop Diagnoser", path: "/demo/" }
          ])
        ]}
      />
      {children}
    </>
  );
}
