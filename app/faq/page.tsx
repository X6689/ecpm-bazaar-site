import type { Metadata } from "next";
import { FAQ_ITEMS } from "@/lib/faq-data";
import { breadcrumbSchema, faqPageSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site-metadata";
import { JsonLd } from "../components/json-ld";
import { FaqContent } from "./faq-content";

export const metadata: Metadata = pageMetadata(
  "Mobile Ad Revenue Diagnosis & 2027 eCPM FAQ",
  "Answers about browser-only CSV ad revenue diagnosis, 2027 eCPM benchmarks, match rate vs show rate, eCPM floor trade-offs, data safety, and the Android app.",
  "/faq/"
);

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqPageSchema(FAQ_ITEMS.map(({ question, answer }) => ({ question, answer }))),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq/" }
          ])
        ]}
      />
      <FaqContent />
    </>
  );
}
