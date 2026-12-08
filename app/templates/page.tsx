import type { Metadata } from "next";
import { breadcrumbSchema, webApplicationSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { JsonLd } from "../components/json-ld";
import { TemplatesContent } from "./templates-content";

export const metadata: Metadata = pageMetadata(
  "Free AdMob, AppLovin MAX, LevelPlay & TopOn CSV Templates (2027)",
  "Download free anonymized CSV templates and a 14-day sample dataset to diagnose mobile ad revenue drops across AdMob, AppLovin MAX, Unity LevelPlay, and TopOn.",
  "/templates/"
);

export default function TemplatesPage() {
  return (
    <>
      <JsonLd
        data={[
          webApplicationSchema({
            name: "eCPM Bazaar Ad Monetization CSV Templates",
            description:
              "Ready-to-use CSV column mapping templates and 14-day sample report for AdMob, AppLovin MAX, Unity LevelPlay, and TopOn.",
            path: "/templates/",
            featureList: [
              "AdMob CSV report template",
              "AppLovin MAX CSV report template",
              "Unity LevelPlay and TopOn CSV template",
              "14-day multi-dimension sample dataset"
            ]
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "CSV Templates", path: "/templates/" }
          ])
        ]}
      />
      <TemplatesContent />
    </>
  );
}
