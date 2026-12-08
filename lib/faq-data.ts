export type FaqItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is-ecpm-bazaar",
    category: "Getting started",
    question: "What does eCPM Bazaar do?",
    answer:
      "eCPM Bazaar provides free, browser-local mobile ad monetization calculators, 2027 global eCPM benchmarks across 50 countries, an app-ads.txt validator, and a CSV revenue-drop diagnoser for AdMob, AppLovin MAX, Unity LevelPlay, and TopOn teams."
  },
  {
    id: "who-is-it-for",
    category: "Getting started",
    question: "Who is eCPM Bazaar built for?",
    answer:
      "It is built for indie mobile game studios, solo app developers, and small monetization teams who have live ad revenue and need to diagnose eCPM, match rate, show rate, and country-mix changes quickly without hiring a dedicated ad-ops analyst."
  },
  {
    id: "first-test",
    category: "Getting started",
    question: "What is the fastest way to diagnose an ad revenue drop?",
    answer:
      "Start with the Zero-CSV 4-Factor Drop Decomposer by typing Requests, Matched Requests, Impressions, and Revenue from two equal periods. Once you see which factor moved first, upload anonymized CSV rows into the full CSV Diagnoser to isolate the exact country, placement, or ad source.",
    link: { href: "/tools/revenue-drop-decomposer/", label: "Open 4-Factor Drop Decomposer" }
  },
  {
    id: "2027-benchmarks",
    category: "2027 eCPM & Tools",
    question: "How should I use the 2027 mobile ad eCPM benchmarks?",
    answer:
      "Use the 2027 eCPM benchmarks as directional market ranges by country tier, ad format (Rewarded, Interstitial, App Open, Native, Banner), and platform (iOS vs Android). Always compare your own app's country-isolated trend rather than a global blended average.",
    link: { href: "/ecpm-benchmarks/", label: "Explore 2027 eCPM Index" }
  },
  {
    id: "january-ecpm-drop",
    category: "2027 eCPM & Tools",
    question: "Why does AdMob and mediation eCPM drop every January?",
    answer:
      "Advertiser Q4 holiday budgets expire on December 31 and reset in Q1, typically reducing Tier-1 eCPMs by 20%–35% in the first two weeks of January while impressions, match rate, and show rate stay mostly normal. Verify with the 4-Factor Decomposer before touching floors.",
    link: { href: "/learn/january-ecpm-drop-2027/", label: "Read the January 2027 eCPM Drop Guide" }
  },
  {
    id: "csv-upload",
    category: "CSV and fields",
    question: "Does eCPM Bazaar upload my CSV files to a server?",
    answer:
      "No. All calculators, the app-ads.txt validator, and the CSV Diagnoser run 100% locally inside your browser. Your raw monetization numbers are never uploaded to our servers."
  },
  {
    id: "csv-fields",
    category: "CSV and fields",
    question: "What CSV columns should I export from AdMob, AppLovin MAX, or LevelPlay?",
    answer:
      "The minimum useful fields are date, revenue, and impressions. Adding country, ad format or placement, ad source, requests, matched requests, and eCPM unlocks full 7-signal attribution.",
    link: { href: "/templates/", label: "Download CSV templates" }
  },
  {
    id: "anonymize",
    category: "CSV and fields",
    question: "Can I anonymize my app names and ad unit IDs before analyzing?",
    answer:
      "Yes. Replace real app names, ad unit IDs, and publisher IDs with neutral labels (like App_A or Rewarded_1) while keeping numeric metrics and segment labels consistent across both periods."
  },
  {
    id: "match-versus-fill",
    category: "Diagnosis method",
    question: "Are match rate, fill rate, and show rate the same thing?",
    answer:
      "No. Match rate measures how often ad networks return a fill for your ad request (Matched / Requests). Show rate measures how often a matched ad actually renders on screen (Impressions / Matched). Keeping them separate prevents misdiagnosing SDK preloading bugs as demand drops.",
    link: { href: "/method/", label: "Read the 7-signal diagnosis method" }
  },
  {
    id: "floor-tradeoff",
    category: "Diagnosis method",
    question: "Why did revenue drop after I raised eCPM floors?",
    answer:
      "A higher manual eCPM floor filters out lower bids, which pushes reported eCPM up but shrinks match rate and total impressions. If match rate falls faster than eCPM rises, net revenue drops. Always test the break-even match rate first.",
    link: { href: "/tools/ecpm-floor-simulator/", label: "Test in eCPM Floor Simulator" }
  },
  {
    id: "live-events",
    category: "Diagnosis method",
    question: "Can live events, holidays, or time-of-day shifts cause a revenue drop?",
    answer:
      "Yes. Major sports broadcasts, school exams, Ramadan, or local holidays can temporarily pull users away during your highest-monetizing hours, cutting impressions while country-level eCPM and match rate stay completely normal.",
    link: { href: "/learn/admob-revenue-drop-live-events/", label: "Read the live-events timing guide" }
  },
  {
    id: "android-app",
    category: "Privacy and safety",
    question: "Is there an offline Android app for eCPM Bazaar?",
    answer:
      "Yes. eCPM Bazaar: CSV Analyzer is available free on Google Play. It runs completely offline on Android via the system Document Picker with zero account login, zero analytics SDKs, and zero server uploads.",
    link: { href: "https://play.google.com/store/apps/details?id=com.ecpmbazaar.diagnosis", label: "View on Google Play" }
  },
  {
    id: "public-workflow",
    category: "Privacy and safety",
    question: "Can I connect my AdMob, MAX, LevelPlay, or TopOn account directly?",
    answer:
      "No. The current public workflow supports only sample data and anonymized CSV rows. Account connections, API integrations, and automatic sync are not available."
  },
  {
    id: "no-credentials",
    category: "Privacy and safety",
    question: "Do I need to share my AdMob, MAX, or LevelPlay login or API keys?",
    answer:
      "Never. eCPM Bazaar does not connect to your ad accounts and never asks for OAuth tokens, API keys, publisher credentials, or user-level personal data."
  },
  {
    id: "free-diagnosis",
    category: "Free diagnosis",
    question: "What happens if I request a free directional diagnosis?",
    answer:
      "The form prepares a structured email draft in your own mail app so you control exactly what anonymized summary is sent. The reply highlights the most likely driver, supporting signals, and first three checks.",
    link: { href: "/free-diagnosis/", label: "Request a free diagnosis" }
  }
];
