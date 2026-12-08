import type { Metadata } from "next";
import { breadcrumbSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { JsonLd } from "../components/json-ld";
import { LearnContent } from "./learn-content";

export const metadata: Metadata = pageMetadata(
  "AdMob, AppLovin MAX, LevelPlay & TopOn Revenue Diagnosis Guides (2027)",
  "18 step-by-step mobile ad revenue drop guides covering January 2027 Q1 resets, AdMob match rate & serving limits, AppLovin MAX bidding, Unity LevelPlay, TopOn, and eCPM floors.",
  "/learn/",
  { enPath: "/learn/", zhPath: "/zh/learn/" }
);

export default function LearnPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Diagnosis Guides", path: "/learn/" }
        ])}
      />
      <LearnContent />
    </>
  );
}
