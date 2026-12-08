import type { SeoGuide } from "./seo-pages";

export const ZH_GUIDE_SLUGS = new Set([
  "january-ecpm-drop-2027",
  "why-did-my-admob-revenue-drop",
  "admob-ad-serving-limit-recovery",
  "applovin-max-ecpm-dropped",
  "unity-levelplay-fill-rate-drop",
  "topon-ecpm-fill-rate-diagnosis"
]);

export const DEEPENING_UPGRADES_BY_SLUG: Record<
  string,
  Pick<SeoGuide, "directAnswer" | "formula" | "diagnosticTable" | "deepDiveSections" | "caution">
> = {
  "admob-revenue-drop-live-events": {
    directAnswer: [
      "Yes — AdMob and mediation revenue frequently drops 15%–35% during major sports matches, national holidays, Ramadan, school exams, or viral TV events even when your country-level eCPM, match rate, and SDK health are completely normal.",
      "Because daily dashboards average 24 hours together, a 3-hour collapse in evening peak impressions looks identical to an eCPM slump at first glance. Checking hourly impressions and impressions-per-DAU first prevents destructive emergency floor changes."
    ],
    formula: {
      expression: "Daily Revenue = Sum(Hourly Active Users × Ads per User × Show Rate × Hourly eCPM / 1,000)",
      explanation:
        "If evening peak hours normally produce 45% of your daily impressions and a live event pulls users away for 3 hours, daily revenue falls sharply even if per-impression eCPM never moved."
    },
    diagnosticTable: {
      title: "Separate Live-Event Timing Shifts From Real Ad-Stack Failures",
      intro: "Compare the affected day against the same weekday one and two weeks earlier before touching settings.",
      columns: ["Observed Signal", "Most Likely Explanation", "Immediate Action"],
      rows: [
        {
          cells: [
            "Peak-hour impressions down 25%+, country eCPM & match rate flat",
            "Audience timing / live event or local holiday pulled active sessions away",
            "Do not alter floors or SDKs; monitor recovery on the next non-event day"
          ],
          guide: { slug: "admob-impressions-dropped-ecpm-normal", label: "Check impression drop guide" }
        },
        {
          cells: [
            "Impressions flat in affected hours, Tier-1 eCPM down 20%+",
            "Advertiser budget pause, Q1 reset, or sudden GEO mix shift",
            "Run a country-isolated eCPM check and compare against 2027 benchmarks"
          ],
          guide: { slug: "country-mix-blended-ecpm", label: "Check country mix guide" }
        },
        {
          cells: [
            "Requests normal during peak hours, matched requests fell sharply",
            "Ad serving limit, CMP consent change, or mediation timeout spike",
            "Audit AdMob Policy Center and network fill rates immediately"
          ],
          guide: { slug: "admob-match-rate-dropped", label: "Check match rate guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Why peak-hour concentration amplifies short audience distractions",
        paragraphs: [
          "Most casual mobile games and utility apps earn 40%–55% of their entire day's ad revenue inside a tight 4-hour local evening window (typically 19:00–23:00 in the user's primary timezone). A major football match, World Cup broadcast, national exam week, or holiday dinner overlaps directly with that high-yield window.",
          "Meanwhile, morning and afternoon sessions continue normally, which makes total daily DAU look only mildly down while total ad impressions and rewarded completions fall disproportionately. Always check hourly impressions in Firebase / GA4 alongside AdMob country reports."
        ]
      },
      {
        title: "Regional calendars that trigger predictable false alarms in 2027",
        paragraphs: [
          "Global apps face overlapping cultural calendars: US Super Bowl and Thanksgiving shift North American evening sessions; Ramadan shifts MENA and Indonesian peak hours from afternoon into 22:00–03:00 local time; Japanese Golden Week and European August holidays alter weekday vs weekend curves.",
          "Annotating your internal revenue log with regional events prevents your team from panicking and destabilizing bidding waterfalls every time a recurring cultural window arrives."
        ]
      }
    ],
    caution: {
      title: "Mistakes to avoid during a timing-driven dip",
      intro: "Reacting to a temporary audience shift with aggressive ad-ops changes often creates a real multi-week drop.",
      items: [
        "Do not lower or raise manual eCPM floors based on 24–48 hours of holiday or match-day volatility.",
        "Do not increase interstitial frequency caps mid-event to 'make up' missing impressions — that damages retention.",
        "Always compare same-weekday windows (e.g., Sunday vs prior Sunday) and verify with the 4-Factor Drop Decomposer first."
      ]
    }
  },
  "country-mix-blended-ecpm": {
    directAnswer: [
      "Blended eCPM is an impression-weighted average across all countries. When Tier-3 regions (such as India, Indonesia, Vietnam, or Brazil) grow faster than Tier-1 markets (US, UK, Japan), blended eCPM mathematically falls — even when every single country's eCPM stayed completely flat or went up.",
      "Always inspect country-isolated eCPM and each country's share of total impressions before diagnosing a pricing collapse."
    ],
    formula: {
      expression: "Blended eCPM = Sum(Country_i Impression Share × Country_i eCPM)",
      explanation:
        "If US ($18 eCPM) drops from 30% to 20% of impressions because India ($1.80 eCPM) surged organically, your blended eCPM plunges by over 25% while US demand is 100% healthy."
    },
    diagnosticTable: {
      title: "Mix Dilution vs True Demand Drop",
      columns: ["Country-Level Check", "Diagnosis", "Correct Next Step"],
      rows: [
        {
          cells: [
            "US/UK/JP eCPM stable, Tier-3 impression share rose 10%+",
            "Pure GEO mix dilution (healthy growth in lower-eCPM markets)",
            "Keep global floors untouched; verify total daily revenue grew"
          ],
          guide: { slug: "admob-ecpm-dropped-impressions-stable", label: "Read stable-impressions eCPM guide" }
        },
        {
          cells: [
            "US/UK/JP eCPM dropped 20%+ individually while shares held steady",
            "Genuine Tier-1 demand shift, Q1 budget reset, or CMP/ATT issue",
            "Check seasonality, GDPR/ATT consent, and ad source bids"
          ],
          guide: { slug: "january-ecpm-drop-2027", label: "Check 2027 Q1 seasonal patterns" }
        },
        {
          cells: [
            "Tier-1 impressions fell while Tier-3 stayed flat",
            "Lost Tier-1 traffic or Tier-1 match-rate failure shifted the mix",
            "Inspect Tier-1 UA, store ranking, and EEA/UK CMP consent"
          ],
          guide: { slug: "admob-match-rate-dropped", label: "Check match rate guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Worked numerical example of the blended-eCPM trap",
        paragraphs: [
          "Suppose in Week 1 your app served 20,000 US impressions at $18.00 eCPM ($360) and 80,000 Indian impressions at $1.50 eCPM ($120). Total revenue is $480 across 100,000 impressions — a blended eCPM of $4.80.",
          "In Week 2, a YouTube feature doubles your Indian traffic to 160,000 impressions ($240) while US stays identical at 20,000 impressions ($360). Total revenue jumps 25% to $600, yet blended eCPM crashes from $4.80 to $3.33 (-30.6%). Teams that stare only at the headline eCPM card panic and start raising floors — accidentally destroying their Indian revenue."
        ]
      }
    ],
    caution: {
      title: "Why global eCPM floors backfire on multi-GEO apps",
      intro: "Applying a single global floor across Tier-1 and Tier-3 traffic is one of the costliest indie monetization mistakes.",
      items: [
        "A $5.00 global floor clears easily in US rewarded video but wipes out 80%+ of Indian and Southeast Asian fill.",
        "Always configure mediation groups and floors by Tier (US / Tier-1 / Tier-2 / Tier-3) or use optimized dynamic pricing.",
        "Cross-check each country against our 2027 50-Country eCPM Benchmark Index before tuning waterfalls."
      ]
    }
  },
  "rewarded-ads-fill-rate-dropped": {
    directAnswer: [
      "Rewarded video is the highest-eCPM format in mobile gaming ($15–$28 in US iOS), so a fill-rate collapse hits revenue immediately. Most rewarded fill drops trace back to one of four causes: aggressive eCPM floors, a broken mediation adapter/bidding partner, an AdMob ad-serving limit, or high request-to-show waste from premature preloading.",
      "Always separate player opt-ins (placement demand), ad requests, matched requests (fill), and completed impressions (show rate) before editing your game's reward economy."
    ],
    formula: {
      expression: "Rewarded Revenue = Rewarded Requests × Match Rate × Show Rate × (Rewarded eCPM / 1,000)",
      explanation:
        "If players still tap 'Watch Ad for 2× Coins' at the same rate, your UX is fine — the break sits inside ad-network supply, floor pricing, or client-side caching."
    },
    diagnosticTable: {
      title: "Isolating Rewarded Video Fill vs Show Failures",
      columns: ["Metric Pattern", "Root Cause", "First Fix to Verify"],
      rows: [
        {
          cells: [
            "Requests up sharply, Match Rate down sharply",
            "Retry loop bug or aggressive preloading firing unmonetized requests",
            "Audit ad-load retry backoff and only preload 1 ad per placement"
          ]
        },
        {
          cells: [
            "Requests flat, Match Rate down across all countries",
            "Ad serving limit, app-ads.txt break, or global floor raised too high",
            "Check Policy Center, validate app-ads.txt, and revert manual floors"
          ],
          guide: { slug: "admob-ad-serving-limit-recovery", label: "Read ad serving limit guide" }
        },
        {
          cells: [
            "Match Rate normal, Show Rate down on Rewarded only",
            "Video asset timing out before display or SDK/adapter lifecycle bug",
            "Check adapter logs, memory pressure on Android, and 60-minute cache expiry"
          ],
          guide: { slug: "admob-show-rate-dropped", label: "Read show rate guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Why single-network rewarded waterfalls run dry faster than banners",
        paragraphs: [
          "Rewarded video relies on performance advertisers (mostly other mobile games and high-LTV apps) whose frequency caps exhaust quickly when one player watches 5–10 rewarded videos in a single session. Relying solely on standalone AdMob or Unity Ads leaves later session impressions unfilled.",
          "Running at least 3–4 bidding partners inside AppLovin MAX, Unity LevelPlay, or AdMob Mediation (for example Google, AppLovin, Unity, Liftoff/Vungle, Mintegral, and Meta) maintains high fill deeper into user sessions."
        ]
      }
    ],
    caution: {
      title: "Guardrails for rewarded ad troubleshooting",
      intro: "Protect player trust when fill rate dips.",
      items: [
        "Never show an active 'Watch Ad' button when no rewarded ad is loaded — hide or dim the button to prevent dead-click frustration.",
        "Do not fire tight 1-second infinite retry loops on load failure; exponential backoff prevents request inflation that depresses match rate."
      ]
    }
  },
  "admob-impressions-dropped-ecpm-normal": {
    directAnswer: [
      "When AdMob impressions fall while eCPM stays normal, your auction pricing and advertiser demand are intact — the revenue loss comes from fewer ads reaching the screen. Split the drop into three upstream layers: fewer active users (DAU), fewer ad requests per user (placement trigger/UX), or lower fill/show conversion.",
      "Do not adjust eCPM floors or swap mediation networks when eCPM is normal; focus on analytics, app release diffs, and placement exposure."
    ],
    formula: {
      expression: "Impressions = DAU × Sessions/DAU × Requests/Session × Match Rate × Show Rate",
      explanation:
        "Checking each ratio left to right pinpoints in 60 seconds whether marketing (DAU), game design (placement entry), or ad tech (match/show) caused the missing impressions."
    },
    diagnosticTable: {
      title: "Pinpointing Where Impressions Disappeared",
      columns: ["Upstream Signal", "Confirmed Cause", "Recommended Action"],
      rows: [
        {
          cells: [
            "DAU down 20%+, Impressions/DAU flat",
            "Organic ranking drop, UA pause, or seasonal holiday traffic dip",
            "Inspect Play Console / App Store Connect acquisition and crash rate"
          ],
          guide: { slug: "admob-revenue-drop-live-events", label: "Check live-event timing guide" }
        },
        {
          cells: [
            "DAU flat, Ad Requests/DAU down 20%+",
            "New app version changed level length, cooldown timer, or trigger bug",
            "Diff the latest app release and inspect placement funnel events"
          ]
        },
        {
          cells: [
            "Requests/DAU flat, Impressions down",
            "Match rate or show rate dropped silently",
            "Run the 4-Factor Drop Decomposer to separate match vs show rate"
          ],
          guide: { slug: "admob-show-rate-dropped", label: "Check show rate guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Common product updates that accidentally cut impressions per user",
        paragraphs: [
          "Indie studios frequently ship gameplay tuning updates — making early levels longer, reducing failure frequency, moving a reward button behind a submenu, or increasing interstitial cooldowns from 45s to 90s — without realizing they cut eligible ad impressions per session by 30%.",
          "Always segment your CSV by App Version whenever impressions drop within 72 hours of a Google Play or App Store rollout."
        ]
      }
    ],
    caution: {
      title: "What not to touch when eCPM is healthy",
      intro: "Avoid breaking working monetization layers while hunting a traffic issue.",
      items: [
        "Do not lower eCPM floors if match rate is already above 85%.",
        "Do not blame AdMob demand until you confirm DAU and Requests/DAU stayed flat."
      ]
    }
  },
  "fill-rate-dropped-after-mediation-update": {
    directAnswer: [
      "A fill-rate drop right after a mediation SDK or adapter update almost always traces to one of four technical breaks: mismatched adapter-to-core SDK versions, dropped network credentials/app IDs, missing ProGuard/R8 keep rules on Android, or an accidental reset of CMP/privacy initialization order.",
      "Isolate the drop by App Version first — if older app versions still fill normally while the new build collapsed, you have a 100% confirmed integration regression."
    ],
    formula: {
      expression: "Post-Update Fill Delta = Fill Rate (New App Version) − Fill Rate (Prior App Version) on Same GEO & Format",
      explanation:
        "Comparing versions side-by-side on the exact same calendar days eliminates seasonality and advertiser demand noise completely."
    },
    diagnosticTable: {
      title: "Mediation Rollout Failure Modes",
      columns: ["Version-Split Pattern", "Likely Technical Break", "Verification Step"],
      rows: [
        {
          cells: [
            "Only new app version dropped across ALL bidders",
            "CMP initialization order, broken manifest/Info.plist ID, or SDK init failure",
            "Run Mediation Test Suite / MAX Mediation Debugger on a release build"
          ]
        },
        {
          cells: [
            "Only one network (e.g. Meta or Unity) dropped to 0% on new version",
            "Incompatible adapter version or stripped reflection class in R8/ProGuard",
            "Verify adapter matrix versions and inspect device logcat for ClassNotFound"
          ],
          guide: { slug: "one-ad-source-stopped-filling", label: "Check single ad-source guide" }
        },
        {
          cells: [
            "Both old and new versions dropped identically at the same timestamp",
            "Server-side mediation dashboard change, floor edit, or policy limit",
            "Inspect dashboard Change History and Policy Center"
          ],
          guide: { slug: "revenue-dropped-after-changing-price-floors", label: "Check price-floor guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Always test release (minified) builds, not just debug APKs",
        paragraphs: [
          "A classic Android mediation bug passes QA completely in debug mode and then fails in production because R8/ProGuard strips third-party adapter classes during release minification. Always validate ad fills with the Mediation Debugger on a signed release build before promoting past a 5% staged rollout."
        ]
      }
    ],
    caution: {
      title: "Rollout safety discipline",
      intro: "Contain revenue risk during every SDK release.",
      items: [
        "Always start mediation SDK updates at a 5%–10% Google Play staged rollout for 48 hours.",
        "Never bundle a major mediation SDK upgrade, a new CMP vendor, and manual floor changes into the same release."
      ]
    }
  },
  "one-ad-source-stopped-filling": {
    directAnswer: [
      "When a single ad source drops to near-zero fill inside a mediation stack, first check whether total app-level fill and net revenue actually dropped. In real-time bidding, one bidder losing share can simply mean another bidder started paying more — which is healthy.",
      "If total app fill and revenue fell alongside that source, audit expired API/Auto-CPM credentials, unverified app-ads.txt lines, placement ID typos, and network-level policy flags."
    ],
    formula: {
      expression: "True Impact = Change in Total App Revenue (All Sources Combined), NOT Single-Source Fill Rate",
      explanation:
        "Mediation exists to let demand partners compete. Removing or panicking over a low-win-rate bidder without checking total auction revenue hurts competition."
    },
    diagnosticTable: {
      title: "Single-Source Drop Triage Matrix",
      columns: ["App-Level Impact", "Source-Level Symptom", "Correct Action"],
      rows: [
        {
          cells: [
            "Total app fill & revenue stable or up",
            "Source A wins dropped while Source B/C wins rose",
            "Normal bidding competition — leave Source A active to maintain bid pressure"
          ]
        },
        {
          cells: [
            "Total app revenue down, Source A bids = 0",
            "Adapter init error, expired token, or missing app-ads.txt line",
            "Check adapter status, refresh Auto-CPM keys, and validate app-ads.txt"
          ],
          guide: { slug: "fill-rate-dropped-after-mediation-update", label: "Check mediation update guide" }
        },
        {
          cells: [
            "Total app revenue down, Source A shows bids but 0 impressions",
            "Source A eCPM floor set above clearing price or creative render error",
            "Lower manual waterfall/floor price and inspect SDK render callbacks"
          ]
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Why expired Auto-CPM credentials silently kill waterfall sources",
        paragraphs: [
          "In hybrid mediation stacks (especially AppLovin MAX and Unity LevelPlay), if a network's reporting API key expires, Auto-CPM stops updating. If the network's stale historical CPM sits too high in the waterfall, it gets called first, fails to fill, adds latency, and drops total app yield."
        ]
      }
    ],
    caution: {
      title: "Avoid removing bidders prematurely",
      intro: "Even a bidder that wins only 4% of impressions raises the second-price auction floor for everyone else.",
      items: [
        "Only disable a broken network if it is causing client-side timeouts, ANRs, or crashes while returning zero bids.",
        "Always check app-ads.txt with our free validator before contacting ad-network support."
      ]
    }
  },
  "revenue-dropped-after-changing-price-floors": {
    directAnswer: [
      "Raising eCPM floors increases the average price of remaining impressions while rejecting lower-priced bids. Whenever match rate falls faster than eCPM rises, total daily revenue drops — even though your eCPM chart looks greener.",
      "Never judge a floor test by eCPM alone. Evaluate Revenue per 1,000 Requests (rCPM) and run the exact break-even math in our free eCPM Floor Simulator before rolling out higher floors."
    ],
    formula: {
      expression: "Break-Even Match Rate = Old Match Rate ÷ (1 + eCPM Lift %)",
      explanation:
        "If raising a floor lifts eCPM by +20%, your match rate can drop by at most 16.7% to break even. If match rate drops 25%, net revenue falls by 10%."
    },
    diagnosticTable: {
      title: "Reading a Price-Floor Experiment Correctly",
      columns: ["eCPM Change", "Match Rate Change", "Net Revenue Verdict"],
      rows: [
        {
          cells: [
            "eCPM +20% ($5.00 → $6.00)",
            "Match rate -10% (80% → 72%)",
            "PROFITABLE (+8.0% net revenue — keep floor and monitor 7 days)"
          ]
        },
        {
          cells: [
            "eCPM +20% ($5.00 → $6.00)",
            "Match rate -25% (80% → 60%)",
            "NET LOSS (-10.0% revenue — revert floor immediately or switch to dynamic)"
          ]
        },
        {
          cells: [
            "eCPM flat or down",
            "Match rate -30%",
            "Floor collided with bidding or policy issue — revert and audit demand"
          ],
          guide: { slug: "admob-match-rate-dropped", label: "Audit match rate drop" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Why static manual floors break in Q1 and Tier-2/Tier-3 GEOs",
        paragraphs: [
          "A static $12 US interstitial floor that cleared comfortably during December holiday auctions will suddenly reject 50% of valid bids on January 2 when market prices reset to $8–$9. Leaving Q4 manual floors active into Q1 is one of the fastest ways to double your January revenue drop.",
          "Whenever possible, rely on open in-app bidding (MAX, LevelPlay, AdMob Bidding) or Google-optimized dynamic floors, and restrict manual floors to isolated A/B tests on single high-volume Tier-1 ad units."
        ]
      }
    ],
    caution: {
      title: "Floor testing rules for small teams",
      intro: "Keep floor changes reversible and measurable.",
      items: [
        "Always record exact Revenue per 1,000 Requests (rCPM = Revenue / Requests × 1,000) before and after.",
        "Test floor edits on a single country + ad unit first — never globally across all GEOs."
      ]
    }
  },
  "mobile-game-ad-revenue-diagnosis-checklist": {
    directAnswer: [
      "When mobile game ad revenue drops, diagnose strictly from top-of-funnel to pricing: (1) DAU & Requests, (2) Match Rate & Policy/app-ads.txt/CMP, (3) Show Rate & SDK/Caching, (4) Country & Format Mix, (5) Ad Source Contribution, (6) Seasonality/Events, and (7) Pure eCPM last.",
      "Running this 7-step order takes under 5 minutes with our Zero-CSV 4-Factor Drop Decomposer and prevents 90% of panic-driven floor and SDK mistakes."
    ],
    formula: {
      expression: "Daily Game Ad Revenue = DAU × Requests/DAU × Match Rate × Show Rate × (Weighted eCPM / 1,000)",
      explanation:
        "Every single ad revenue anomaly in AdMob, AppLovin MAX, Unity LevelPlay, or TopOn must appear inside at least one of these five multipliers."
    },
    diagnosticTable: {
      title: "The 5-Minute Mobile Game Ad Revenue Triage Order",
      columns: ["Check Step", "Primary Metric", "If This Dropped First → Go Here"],
      rows: [
        {
          cells: [
            "1. Traffic & Exposure",
            "DAU, Requests/DAU, Hourly Impressions",
            "Check live events, store ranking, or recent gameplay update"
          ],
          guide: { slug: "admob-impressions-dropped-ecpm-normal", label: "Impression drop guide" }
        },
        {
          cells: [
            "2. Supply & Policy",
            "Match Rate, Fill Rate, Policy Center, app-ads.txt",
            "Check ad-serving limits, CMP consent, or high manual floors"
          ],
          guide: { slug: "admob-match-rate-dropped", label: "Match rate guide" }
        },
        {
          cells: [
            "3. Rendering & SDK",
            "Show Rate (Impressions / Matched)",
            "Audit ad preloading, adapter versions, and Android crashes"
          ],
          guide: { slug: "admob-show-rate-dropped", label: "Show rate guide" }
        },
        {
          cells: [
            "4. Mix & Seasonality",
            "Country-isolated eCPM & Format Share",
            "Verify Tier-3 traffic dilution and Q1 January budget resets"
          ],
          guide: { slug: "january-ecpm-drop-2027", label: "January 2027 eCPM guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Build a repeatable weekly monetization log",
        paragraphs: [
          "Indie studios with 1–5 people rarely lose money because they lack enterprise BI tools; they lose money because they forget what changed 6 days ago. Keep a one-line changelog of app releases, SDK/adapter updates, UA geo shifts, and floor edits so every diagnosis has an exact timestamp anchor."
        ]
      }
    ],
    caution: {
      title: "The golden rule of indie ad-ops",
      intro: "Change one variable at a time.",
      items: [
        "Never change floors, update adapters, and alter ad frequency in the same 48-hour window.",
        "Always compare equal 7-day periods (e.g., Mon–Sun vs prior Mon–Sun) once you confirm an outage is not a sudden 0-fill crash."
      ]
    }
  }
};

export const NEW_GUIDES_2027: SeoGuide[] = [
  {
    slug: "january-ecpm-drop-2027",
    title: "Why Mobile Ad eCPM Drops Every January (2027 Guide): Seasonality vs Real Bugs",
    description:
      "Understand why AdMob, AppLovin MAX, and Unity LevelPlay eCPMs drop 20%–35% every January, how to verify it is not a stack bug, and what to adjust for Q1 2027.",
    metaTitle: "January 2027 eCPM Drop: Seasonality vs Real Ad Stack Bugs",
    metaDescription:
      "AdMob or AppLovin eCPM crashed in January 2027? See expected Q1 drop ranges by country tier, verify seasonality vs SDK bugs in 3 seconds, and avoid floor traps.",
    eyebrow: "2027 Q1 Seasonality",
    intro:
      "Every year between December 26 and January 15, mobile game and app developers watch eCPMs fall 20%–35% almost overnight. Before ripping apart your AdMob, AppLovin MAX, or Unity LevelPlay setup, use this 2027 Q1 diagnostic guide to separate normal advertiser budget resets from genuine technical breaks.",
    directAnswer: [
      "A 20%–35% eCPM drop in Tier-1 countries (US, UK, CA, AU, DE) during the first three weeks of January is completely normal across Google AdMob, AppLovin MAX, Unity LevelPlay, and Meta Audience Network.",
      "Q4 holiday retail and gaming UA budgets exhaust on December 31 while Q1 brand and performance budgets take 2–4 weeks to reload. If your Impressions, Match Rate, and Show Rate stayed steady while country-level eCPMs dropped in line with market ranges, do NOT break your mediation stack."
    ],
    formula: {
      expression: "Q1 Seasonality Check: Requests ≈ Stable, Match Rate ≈ Stable, Show Rate ≈ Stable, Tier-1 eCPM ↓ 20%–35%",
      explanation:
        "True seasonal resets hit eCPM while leaving upstream funnel metrics (requests, match rate, show rate) intact — unless static Q4 manual floors are choking your January fill."
    },
    diagnosticTable: {
      title: "Expected January 2027 eCPM Drop Ranges vs Red Flags",
      intro: "Compare your January 1–14 metrics against December 1–20 baselines.",
      columns: ["Market / Signal", "Normal January 2027 Behavior", "Red Flag (Real Bug — Investigate Now!)"],
      rows: [
        {
          cells: [
            "Tier 1 (US, UK, CA, AU, DE)",
            "eCPM drops -24% to -35%; match rate stable",
            "eCPM drops >50% OR match rate plunges >20%"
          ],
          guide: { slug: "admob-match-rate-dropped", label: "Check match rate guide" }
        },
        {
          cells: [
            "Tier 2 (BR, MX, ES, IT, TW)",
            "eCPM drops -18% to -25%; Lunar New Year lifts APAC late Jan/Feb",
            "Zero fill on one bidding source or sudden show-rate drop"
          ],
          guide: { slug: "one-ad-source-stopped-filling", label: "Check single-source guide" }
        },
        {
          cells: [
            "Tier 3 (IN, ID, VN, PH)",
            "eCPM drops -14% to -20%; volume remains strong",
            "Static floors rejecting 50%+ of requests"
          ],
          guide: { slug: "revenue-dropped-after-changing-price-floors", label: "Check price-floor trap" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "The #1 Hidden January Killer: Stale Q4 Manual eCPM Floors",
        paragraphs: [
          "The most common mistake developers make in January 2027 is leaving December manual eCPM floors untouched. Suppose you set a $14 US Rewarded floor in late November when auctions cleared at $22. On January 3, when US rewarded bids reset to $13–$15, that stale floor suddenly rejects half your eligible auctions — turning a normal -25% seasonal dip into a -55% revenue catastrophe.",
          "Action: Audit every manual floor on January 2. Switch manual floors to dynamic / automated ('All prices' or open bidding) or lower them by 25%–30% until February demand rebounds."
        ]
      },
      {
        title: "When does Q1 2027 eCPM typically recover?",
        paragraphs: [
          "Historically, mobile eCPMs bottom out between January 5 and January 20, begin climbing modestly in mid-February (assisted by Valentine's Day, Lunar New Year in APAC, and fresh Q1 UA campaigns), and step up sharply in the final two weeks of March (end-of-quarter spend + Japanese fiscal year-end)."
        ]
      }
    ],
    caution: {
      title: "What NOT to do during the January eCPM dip",
      intro: "Protect your app's long-term retention and bidding health.",
      items: [
        "Do not cram extra interstitial ads into gameplay to chase December revenue — lower retention in January destroys Q2–Q4 LTV.",
        "Do not rip out working mediation partners solely because their January eCPM is lower than December.",
        "Run our Zero-CSV 4-Factor Drop Decomposer first to confirm whether eCPM or Match Rate caused the drop."
      ]
    },
    checksTitle: "January 2027 Q1 Verification Checklist",
    checks: [
      "Run Baseline (Dec 1–14) vs Comparison (Jan 2–15) in the 4-Factor Drop Decomposer.",
      "Verify Requests, Match Rate, and Show Rate stayed within ±8%.",
      "Audit and relax any Q4 manual eCPM floors that are now choking January fill.",
      "Compare your country-level eCPM against our 2027 50-Country eCPM Benchmark Index.",
      "Check AdMob Policy Center and app-ads.txt to rule out coincidental policy flags."
    ],
    diagnosisTitle: "How to act on Q1 seasonality",
    diagnosis:
      "If match rate and impressions are healthy and your country-level eCPM drop falls within the -20% to -35% Tier-1 range, it is macro seasonality. Relax stale manual floors, use January to optimize ad placement UX and add bidding partners, and avoid reactive SDK churn.",
    nextAction: "Verify whether your January drop is pure eCPM or hidden floor-induced match loss using our 4-Factor Decomposer.",
    related: ["admob-ecpm-dropped-impressions-stable", "revenue-dropped-after-changing-price-floors", "why-did-my-admob-revenue-drop"]
  },
  {
    slug: "admob-ad-serving-limit-recovery",
    title: "AdMob Ad Serving Limit Recovery Guide (2027): Diagnosis & Fix Timeline",
    description:
      "Hit by 'The number of ads you can show has been limited' in AdMob? Learn how to spot silent limits via match rate, audit invalid traffic (IVT), and recover cleanly.",
    metaTitle: "AdMob Ad Serving Limit Recovery Guide (2027): Fix IVT & Match Rate",
    metaDescription:
      "Diagnose and recover from an AdMob ad serving limit. Check match-rate signatures, fix accidental clicks and test-device leaks, and prevent repeat restrictions.",
    eyebrow: "AdMob Policy & IVT",
    intro:
      "An AdMob ad-serving limit is one of the sharpest shocks an indie developer can experience: match rate plunges from 90%+ down to 5%–30% overnight, and revenue drops 80%–95%. Understanding the exact trigger patterns lets you fix traffic quality cleanly instead of prolonging the penalty.",
    directAnswer: [
      "Google AdMob places two types of serving limits: 'Account being assessed' (common for brand-new accounts or sudden traffic spikes) and 'Invalid traffic concerns' (triggered by abnormal CTR, accidental clicks, self-clicks, or low-quality incentivized traffic).",
      "You cannot appeal an automated ad serving limit directly — recovery typically takes 14 to 45 days once the underlying invalid-traffic source is eliminated and Google observes clean, organic session behavior."
    ],
    formula: {
      expression: "Ad Limit Signature: Requests = Normal/Up, Match Rate ↓ 60%–95%, Policy Center Warning = Active",
      explanation:
        "Unlike a market eCPM slump, an ad-serving limit throttles matched requests across virtually all countries and ad units simultaneously."
    },
    diagnosticTable: {
      title: "Common AdMob Serving Limit Triggers & Fixes",
      columns: ["Traffic / UX Pattern", "Why Google Flags It", "Concrete Remediation"],
      rows: [
        {
          cells: [
            "Banner or interstitial CTR > 5%–8%",
            "Accidental clicks caused by placing banners next to game buttons or delayed interstitials",
            "Add 16dp+ safe padding around banners and show interstitials only at natural pauses"
          ]
        },
        {
          cells: [
            "Developer / QA team testing live ad unit IDs",
            "Repeated impressions/clicks from a handful of devices triggers IVT immediately",
            "Always register test devices and use Google official test ad unit IDs in debug builds"
          ]
        },
        {
          cells: [
            "Sudden paid/social burst from low-intent traffic sources",
            "High bounce + abnormal click patterns during 'Account assessment'",
            "Pause questionable traffic sources and prioritize clean Play Store / App Store organic users"
          ]
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Should you remove AdMob SDK or switch mediation during a limit?",
        paragraphs: [
          "Do not delete your AdMob ad units or abandon the account if you want the limit lifted — Google needs clean, low-volume legitimate traffic to re-evaluate your app's quality. However, if you already run mediation (AppLovin MAX or Unity LevelPlay), other bidding networks (AppLovin, Unity, Liftoff, Mintegral) will automatically absorb eligible requests while AdMob cools down.",
          "Never create a second AdMob account to bypass a limit; duplicate publisher accounts result in permanent termination."
        ]
      }
    ],
    caution: {
      title: "Actions that extend an AdMob serving limit",
      intro: "Avoid these panicked mistakes while limited.",
      items: [
        "Never ask friends, beta testers, or Telegram groups to click ads 'to test if ads are back'.",
        "Never buy cheap incentivized installs or click-farm traffic to dilute CTR.",
        "Always check your app-ads.txt status using our free validator to ensure no verification warnings overlap."
      ]
    },
    checksTitle: "Ad Serving Limit Recovery Checklist",
    checks: [
      "Check AdMob Policy Center to distinguish 'Account being assessed' vs 'Invalid traffic'.",
      "Audit CTR by ad unit and country — fix any placement with abnormally high accidental clicks.",
      "Confirm 100% of developer and QA devices use official Google test ad IDs.",
      "Pause suspicious or incentivized UA campaigns immediately.",
      "Keep clean mediation partners active (MAX / LevelPlay) while AdMob traffic quality re-stabilizes."
    ],
    diagnosisTitle: "Expected recovery timeline",
    diagnosis:
      "Clean accounts under initial assessment frequently recover within 2–4 weeks. Accounts with accidental-click layouts recover only after shipping a fixed app update and allowing 2–6 weeks of clean impressions.",
    nextAction: "Inspect whether match rate collapsed globally or only in one country using our CSV Diagnoser or 4-Factor Decomposer.",
    related: ["admob-match-rate-dropped", "why-did-my-admob-revenue-drop", "admob-gdpr-cmp-ecpm-drop"]
  },
  {
    slug: "admob-show-rate-dropped",
    title: "AdMob Show Rate Dropped: Why Matched Ads Are Not Becoming Impressions",
    description:
      "Diagnose a low AdMob or mediation show rate (Impressions ÷ Matched Requests) caused by premature preloading, ad expiration, interstitial timing, or SDK rendering bugs.",
    metaTitle: "AdMob Show Rate Dropped: Fix Preloading & Rendering Leaks",
    metaDescription:
      "AdMob matched requests are high but show rate dropped? Learn how to fix ad caching, 60-minute expiry, premature interstitial loads, and Android ANR issues.",
    eyebrow: "Show Rate & Rendering",
    intro:
      "Show rate (Impressions ÷ Matched Requests) is the silent revenue leak most indie teams overlook. You can have 95% match rate and strong eCPMs, yet lose 30%–50% of revenue if matched ads expire in memory before the user ever reaches the ad placement.",
    directAnswer: [
      "A healthy show rate is typically 75%–90%+ for banners, 65%–85% for interstitials, and 50%–80% for rewarded video (depending on pre-caching strategy). When show rate drops sharply while match rate stays steady, the root cause is almost always client-side caching, UI timing, or SDK rendering — NOT advertiser demand.",
      "Because low show rates also signal wasted inventory to bidders, fixing a broken show rate often lifts your eCPM as well."
    ],
    formula: {
      expression: "Show Rate = (Impressions ÷ Matched Requests) × 100%",
      explanation:
        "Matched requests prove the ad network gave you an ad. Show rate measures whether your app actually presented that loaded ad on screen."
    },
    diagnosticTable: {
      title: "Diagnosing Low Show Rate by Ad Format",
      columns: ["Ad Format", "Typical Show-Rate Leak", "Engineering Fix"],
      rows: [
        {
          cells: [
            "Interstitial",
            "Preloaded at app launch even though 50% of users exit before Level 1 ends",
            "Delay preload until 10–15 seconds before the likely transition point"
          ]
        },
        {
          cells: [
            "Rewarded Video",
            "Cached video expires (>60 min) or user never opens the optional reward screen",
            "Preload only when entering the lobby/level that exposes the reward button"
          ]
        },
        {
          cells: [
            "Banner / App Open",
            "Off-screen container, overlapping view blocking visibility, or cold-start timeout",
            "Verify viewability constraints, avoid hidden WebViews, and cap App Open wait time"
          ]
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Why excessive preloading hurts both Show Rate and eCPM",
        paragraphs: [
          "Ad networks track how often their winning bids turn into billed impressions. If your app requests and wins 100,000 interstitials per day on startup but only displays 28,000 of them, bidders observe a 28% show rate and throttle high-paying campaigns away from your inventory."
        ]
      }
    ],
    caution: {
      title: "Show-rate diagnostic reminders",
      intro: "Separate match rate from show rate in every report.",
      items: [
        "Always check show rate per App Version after any Unity, Flutter, or Android SDK release.",
        "Use our 4-Factor Revenue Drop Decomposer to calculate the exact dollar cost of a show-rate drop."
      ]
    },
    checksTitle: "Show Rate Recovery Checklist",
    checks: [
      "Separate Match Rate (Matched/Requests) and Show Rate (Impressions/Matched) by ad unit.",
      "Segment show rate by App Version and OS (Android vs iOS).",
      "Audit where loadAd() is called — eliminate eager startup preloads for low-reach placements.",
      "Check Crashlytics / Play Vitals for Android OOM or WebView rendering crashes.",
      "Verify banners are not covered by overlays, safe-area insets, or off-screen scroll containers."
    ],
    diagnosisTitle: "Key takeaway",
    diagnosis:
      "When Match Rate is healthy and Show Rate drops, the fix lives inside your app code and preload timing — not inside AdMob floor settings.",
    nextAction: "Quantify exact show-rate revenue loss in 3 seconds with our 4-Factor Drop Decomposer.",
    related: ["admob-match-rate-dropped", "rewarded-ads-fill-rate-dropped", "admob-impressions-dropped-ecpm-normal"]
  },
  {
    slug: "admob-gdpr-cmp-ecpm-drop",
    title: "AdMob GDPR / UMP Consent & CMP eCPM Drop: EEA & UK Troubleshooting (2027)",
    description:
      "Did European (EEA, UK, Switzerland) eCPM or match rate collapse after enabling Google UMP or a CMP? Diagnose TCF v2.2 consent strings, non-personalized fallback, and consent-rate recovery.",
    metaTitle: "AdMob GDPR / CMP eCPM & Match Rate Drop Fix (EEA & UK)",
    metaDescription:
      "Fix sudden EEA, UK, and Switzerland AdMob eCPM and match rate drops caused by broken UMP/CMP consent strings, low opt-in rates, or SDK initialization order.",
    eyebrow: "GDPR / CMP Consent",
    intro:
      "If your US and Asian ad revenue is untouched while UK, Germany, France, Italy, and Spain dropped 30%–70% overnight, suspect your Google UMP or IAB TCF v2.2 Consent Management Platform (CMP) immediately.",
    directAnswer: [
      "Google requires a Google-certified CMP with valid IAB TCF v2.2 consent signals to serve personalized and limited ads in the EEA, UK, and Switzerland. A misconfigured CMP or initializing AdMob/MAX before the consent callback completes causes ad requests to drop into low-paying non-personalized ads — or fail to fill completely.",
      "Always verify your regional split first: an EEA+UK-only drop is almost never global demand."
    ],
    formula: {
      expression: "EEA Revenue Impact = (Consent Opt-In % × Personalized eCPM) + (Opt-Out % × Non-Personalized eCPM)",
      explanation:
        "Non-personalized bids in Europe typically clear 35%–60% lower than personalized bids; broken TCF strings can cut match rate near zero."
    },
    diagnosticTable: {
      title: "EEA & UK CMP Failure Signatures",
      columns: ["Symptom in EEA / UK", "Likely CMP Cause", "Fix"],
      rows: [
        {
          cells: [
            "Match rate plunged to <15% in DE/FR/UK/IT only",
            "Missing certified CMP, expired TCF string, or AdMob initialized before UMP callback",
            "Verify certified CMP status in AdMob Privacy & Messaging and await UMP completion"
          ]
        },
        {
          cells: [
            "Match rate okay, EEA eCPM fell 30%–45%",
            "Low consent opt-in rate pushing majority of traffic into non-personalized ads",
            "Audit CMP copy clarity, language localization, and two-option vs three-option layout"
          ]
        },
        {
          cells: [
            "Third-party bidders (MAX/LevelPlay) dropped in EU",
            "Partner vendor IDs missing from your CMP vendor list",
            "Add all active mediation partners to your UMP/CMP ad-partner list"
          ]
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Verify your mediation partner list inside AdMob Privacy & Messaging",
        paragraphs: [
          "Even when Google AdMob itself receives consent, third-party bidders inside mediation (AppLovin, Unity, Meta, Liftoff, Mintegral) will not bid on EEA users unless they are explicitly included in your CMP's vendor list and consent is passed via mediation privacy APIs."
        ]
      }
    ],
    caution: {
      title: "Compliance first",
      intro: "Never use dark patterns that violate GDPR or Google EU User Consent Policy.",
      items: [
        "Always localize your CMP dialog into German, French, Spanish, Italian, and local EU languages.",
        "Test your consent flow with a European VPN or UMP debug geography override on every release."
      ]
    },
    checksTitle: "EEA / UK CMP Audit Checklist",
    checks: [
      "Confirm the revenue or match-rate drop is isolated to EEA, UK, and Switzerland.",
      "Check AdMob → Privacy & Messaging → European regulations for error banners or low consent rates.",
      "Verify your app waits for UMP consent resolution before calling MobileAds.initialize().",
      "Confirm every mediation partner is added to your CMP's active vendor list.",
      "Compare UK/Germany/France eCPMs against our 2027 European Country Benchmarks."
    ],
    diagnosisTitle: "Diagnosis summary",
    diagnosis:
      "An EEA/UK-isolated match-rate or eCPM crash is a consent-pipeline issue until proven otherwise. Fix UMP timing and partner vendor declarations before touching mediation floors.",
    nextAction: "Check UK, Germany, and France 2027 eCPM benchmarks to gauge how far below baseline your EU traffic sits.",
    related: ["admob-match-rate-dropped", "country-mix-blended-ecpm", "admob-ad-serving-limit-recovery"]
  },
  {
    slug: "applovin-max-ecpm-dropped",
    title: "AppLovin MAX eCPM Dropped: Step-by-Step Mediation Troubleshooting (2027)",
    description:
      "Diagnose a sudden AppLovin MAX eCPM or revenue drop across bidding partners, Auto-CPM credentials, waterfall pricing, ad review blocks, country mix, and Q1 seasonality.",
    metaTitle: "AppLovin MAX eCPM Dropped: Mediation Diagnosis Guide (2027)",
    metaDescription:
      "Why did AppLovin MAX eCPM drop? Check bidding partner health, expired Auto-CPM keys, stale waterfall CPMs, app-ads.txt, country mix, and Q1 2027 resets.",
    eyebrow: "AppLovin MAX Diagnosis",
    intro:
      "AppLovin MAX powers real-time in-app bidding for thousands of mobile games, which makes diagnosing an eCPM drop slightly different from standalone AdMob. A drop in MAX can stem from a single broken bidder, expired Auto-CPM reporting keys, stale waterfall lines, or GEO mix dilution.",
    directAnswer: [
      "Start in MAX Advanced Reporting by splitting revenue by Network Name, Country, and Ad Format across two equal 7-day periods. If AppLovin Exchange (ALX) and all third-party bidders dropped together in Tier-1 countries, suspect seasonality, country mix, or traffic quality.",
      "If only one major bidder (such as Google Bidding, Meta, Unity, or Liftoff) dropped to zero while others held steady, inspect adapter versions, API credentials, and app-ads.txt immediately."
    ],
    formula: {
      expression: "MAX Auction Yield = Winning Bid Density across (AppLovin + Google + Meta + Unity + Liftoff + Mintegral + Pangle)",
      explanation:
        "Even when AppLovin wins the majority of impressions, losing a strong #2 bidder reduces second-price auction pressure and lowers your clearing eCPM."
    },
    diagnosticTable: {
      title: "AppLovin MAX Revenue Drop Triage Matrix",
      columns: ["MAX Report Pattern", "Most Likely Root Cause", "First Action"],
      rows: [
        {
          cells: [
            "1 bidder dropped to 0 bids/impressions; overall eCPM down 10%–20%",
            "Broken adapter, expired SDK key, or missing bidder line in app-ads.txt",
            "Open MAX Mediation Debugger & validate app-ads.txt"
          ],
          guide: { slug: "one-ad-source-stopped-filling", label: "Single ad-source guide" }
        },
        {
          cells: [
            "Waterfall network fill collapsed; latency spiked",
            "Auto-CPM credential expired leaving outdated manual CPM tier",
            "Re-authenticate network API credentials and migrate to bidding where supported"
          ],
          guide: { slug: "applovin-max-bidding-vs-waterfall", label: "MAX Bidding vs Waterfall guide" }
        },
        {
          cells: [
            "All MAX bidders dropped 20%–35% in US/UK/CA simultaneously",
            "Q1 January reset, country mix shift, or user fatigue (high impressions/DAU)",
            "Check 2027 country benchmarks and impressions-per-DAU trend"
          ],
          guide: { slug: "january-ecpm-drop-2027", label: "Read January 2027 guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Check Ad Review rules and aggressive category blocks",
        paragraphs: [
          "Blocking broad advertiser categories (such as competing casual games or high-paying performance genres) in MAX Ad Review can silently remove your top bidders in Tier-1 countries. Review recent Ad Review rule changes whenever Tier-1 eCPM falls suddenly without an SDK release."
        ]
      },
      {
        title: "Diagnose MAX exports locally in eCPM Bazaar",
        paragraphs: [
          "Export two matching periods from MAX Advanced Reporting (Date, Country, Ad Format, Network, Impressions, Estimated Revenue) using our free AppLovin MAX CSV template, and drop them into our browser-local CSV Diagnoser to see the exact country/network driver in seconds."
        ]
      }
    ],
    caution: {
      title: "AppLovin MAX pitfalls to avoid",
      intro: "Keep your MAX auction healthy.",
      items: [
        "Do not disable bidding partners with low win rates — their bids still push up the winning price.",
        "Always check 'Impressions per DAU' alongside eCPM: impression fatigue decays per-impression eCPM 3%–5% per consecutive ad."
      ]
    },
    checksTitle: "AppLovin MAX Diagnostic Checklist",
    checks: [
      "Split MAX Advanced Reporting by Network Name to check if one bidder went silent.",
      "Verify Auto-CPM API credentials are green for all non-bidding waterfall networks.",
      "Run MAX Mediation Debugger on a release build to verify all adapters initialize.",
      "Validate app-ads.txt includes AppLovin and all bidding partners.",
      "Check country mix and Q1 seasonality before editing MAX CPM floors."
    ],
    diagnosisTitle: "MAX recovery takeaway",
    diagnosis:
      "Healthy MAX eCPM depends on healthy bidding competition. Restore missing bidders and clean Auto-CPM credentials before raising static floors.",
    nextAction: "Download our AppLovin MAX CSV template or run the Zero-CSV 4-Factor Drop Decomposer right now.",
    related: ["applovin-max-bidding-vs-waterfall", "one-ad-source-stopped-filling", "january-ecpm-drop-2027"]
  },
  {
    slug: "applovin-max-bidding-vs-waterfall",
    title: "AppLovin MAX Bidding vs Waterfall (2027): When Hybrid Floors Help or Hurt",
    description:
      "Compare pure in-app bidding vs hybrid waterfalls in AppLovin MAX for indie games in 2027. Learn how waterfall latency, Auto-CPM drift, and floor pricing affect net ARPDAU.",
    metaTitle: "AppLovin MAX Bidding vs Waterfall (2027): ARPDAU & Latency Guide",
    metaDescription:
      "Should indie games run pure in-app bidding or hybrid waterfalls in AppLovin MAX? Compare fill rate, latency, Auto-CPM maintenance, and net eCPM yield in 2027.",
    eyebrow: "Mediation Architecture",
    intro:
      "In 2027, almost every major mobile ad network supports real-time in-app bidding inside AppLovin MAX. Yet many indie studios still carry legacy 15-line manual waterfalls that add latency, drop show rate, and require constant Auto-CPM babysitting.",
    directAnswer: [
      "For indie and small mobile game teams without a full-time ad-ops manager, a pure in-app bidding stack (AppLovin, Google Bidding, Meta, Unity, Liftoff/Vungle, Mintegral, Pangle, DT Exchange) almost always beats a manually maintained waterfall on net ARPDAU and engineering hours.",
      "Only add 1–2 lightweight traditional waterfall backup instances if a high-value regional network in your core GEO does not yet support bidding for your format."
    ],
    formula: {
      expression: "Net Yield = (Real-Time Auction Clearing Price × Faster Show Rate) − Waterfall Latency Drop-Off",
      explanation:
        "Every sequential waterfall step adds 150–400 ms of load latency; on rewarded and interstitial placements, slower loads directly cut Show Rate."
    },
    diagnosticTable: {
      title: "Pure Bidding vs Hybrid Waterfall in 2027",
      columns: ["Dimension", "Pure In-App Bidding", "Legacy Manual Waterfall"],
      rows: [
        {
          cells: [
            "Auction Efficiency",
            "Every bidder prices every impression in real time",
            "Historical averages lag Q1/Q4 market swings by days"
          ]
        },
        {
          cells: [
            "Load Latency & Show Rate",
            "Parallel auction — fastest load, highest show rate",
            "Sequential calls add latency and cause ad timeouts"
          ]
        },
        {
          cells: [
            "Ad-Ops Maintenance",
            "Near zero — ideal for 1–10 person indie studios",
            "High — requires weekly floor tuning & Auto-CPM checks"
          ]
        }
      ]
    },
    deepDiveSections: [
      {
        title: "How to A/B test moving from Waterfall to Pure Bidding",
        paragraphs: [
          "Use MAX's built-in A/B testing tool (50/50 split for 7–14 full days) and judge strictly on Total ARPDAU and Revenue per 1,000 Requests — never on eCPM alone. Test your highest-volume Tier-1 rewarded or interstitial ad unit first."
        ]
      }
    ],
    caution: {
      title: "Hybrid setup traps",
      intro: "Avoid self-sabotaging your bidding auction.",
      items: [
        "Do not set aggressive high waterfall floors that starve real-time bidders of volume.",
        "Use our eCPM Floor vs Fill Rate Simulator before inserting any manual floor above bidders."
      ]
    },
    checksTitle: "2027 MAX Stack Modernization Checklist",
    checks: [
      "Enable real-time bidding for Google, Meta, Unity, Liftoff, Mintegral, Pangle, and AppLovin.",
      "Audit legacy waterfall instances contributing <2% of revenue and prune slow callers.",
      "Run a 14-day MAX A/B test comparing ARPDAU before finalizing stack changes.",
      "Verify app-ads.txt covers every active bidder with our free validator."
    ],
    diagnosisTitle: "Bottom line for indie teams",
    diagnosis:
      "Simpler, parallel bidding stacks outperform bloated waterfalls by boosting Show Rate and capturing live Q4/Q1 price moves automatically.",
    nextAction: "Model your floor vs fill trade-off in our eCPM Floor Simulator before changing waterfall prices.",
    related: ["applovin-max-ecpm-dropped", "revenue-dropped-after-changing-price-floors", "unity-levelplay-fill-rate-drop"]
  },
  {
    slug: "unity-levelplay-fill-rate-drop",
    title: "Unity LevelPlay (ironSource) Fill Rate Dropped: Complete Diagnosis Guide (2027)",
    description:
      "Diagnose Unity LevelPlay / ironSource fill rate, match rate, and eCPM drops across Unity Engine upgrades, adapter mismatches, bidder instances, and country mix.",
    metaTitle: "Unity LevelPlay Fill Rate Dropped: Fix Adapters & Bidding (2027)",
    metaDescription:
      "Unity LevelPlay (ironSource) fill rate or revenue crashed? Check Unity SDK/adapter mismatches, bidder priority, app-ads.txt, and show-rate leaks step by step.",
    eyebrow: "Unity LevelPlay Diagnosis",
    intro:
      "Unity LevelPlay (combining ironSource mediation and Unity Ads) is a staple for Unity-built mobile games. When LevelPlay fill rate or revenue suddenly drops, the culprit is frequently either a Unity engine/adapter version mismatch or misconfigured bidding vs waterfall instances.",
    directAnswer: [
      "First split your LevelPlay report by App Version, Ad Source, and Country. If fill rate dropped strictly on a newly shipped Unity build, check the LevelPlay Integration Helper / Test Suite for mismatched network adapters or Android Gradle dependency conflicts.",
      "If fill rate dropped across all app versions simultaneously, inspect instance capping, eCPM floors, app-ads.txt verification, and AdMob/Meta bidder credentials."
    ],
    formula: {
      expression: "LevelPlay Revenue = Availability Checks × Fill Rate × Completion/Show Rate × (eCPM / 1,000)",
      explanation:
        "In Unity games, separating 'ad available' checks from actual impressions reveals whether ad supply failed or gameplay trigger timing broke."
    },
    diagnosticTable: {
      title: "Unity LevelPlay Common Failure Signatures",
      columns: ["Symptom", "Root Cause", "Verification Step"],
      rows: [
        {
          cells: [
            "New Unity build fill down 30%+ on Android only",
            "EDM4U / Gradle dependency conflict or missing ProGuard rules for adapters",
            "Run Integration Helper and inspect release APK logcat for adapter init errors"
          ],
          guide: { slug: "fill-rate-dropped-after-mediation-update", label: "Check post-update guide" }
        },
        {
          cells: [
            "Third-party bidders (AdMob, Meta, Liftoff) dropped to 0%",
            "Stale adapter, broken bidding token, or missing app-ads.txt lines",
            "Update adapters via LevelPlay Network Manager and validate app-ads.txt"
          ],
          guide: { slug: "one-ad-source-stopped-filling", label: "Check ad-source guide" }
        },
        {
          cells: [
            "Fill rate normal, LevelPlay eCPM dropped 25%",
            "Q1 budget reset, Tier-3 traffic surge, or single-bidder reliance",
            "Compare against 2027 country benchmarks and add competing bidders"
          ],
          guide: { slug: "country-mix-blended-ecpm", label: "Check country mix guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Keep third-party bidding competitive inside LevelPlay",
        paragraphs: [
          "Relying predominantly on Unity Ads + ironSource Ads without enabling Google Bidding, Meta, Liftoff, and Mintegral leaves 15%–30% of Tier-1 and APAC auction yield on the table. Always verify in LevelPlay Performance Reports that at least 4–5 demand sources actively win impressions."
        ]
      }
    ],
    caution: {
      title: "Unity upgrade hygiene",
      intro: "Prevent silent adapter breakage on Unity LTS bumps.",
      items: [
        "Whenever upgrading Unity LTS or Gradle versions, re-resolve Android dependencies via External Dependency Manager and test real ads on a release build.",
        "Export LevelPlay reports with our free CSV template to run a 7-dimension drop check in eCPM Bazaar."
      ]
    },
    checksTitle: "Unity LevelPlay Troubleshooting Checklist",
    checks: [
      "Split fill rate by App Version to rule in/out a recent Unity build regression.",
      "Run LevelPlay Test Suite on a signed release APK/IPA to confirm every adapter loads.",
      "Verify Bidding vs Instance waterfall settings and check for overly high manual CPM floors.",
      "Validate app-ads.txt includes ironSrc, Unity, Google, and all active bidders.",
      "Upload anonymized LevelPlay CSV rows into eCPM Bazaar's local CSV Diagnoser."
    ],
    diagnosisTitle: "LevelPlay recovery summary",
    diagnosis:
      "Adapter sync + multi-bidder diversity + clean show-rate timing resolve over 80% of Unity LevelPlay fill drops.",
    nextAction: "Download the LevelPlay / TopOn CSV template or validate your app-ads.txt file right now.",
    related: ["fill-rate-dropped-after-mediation-update", "applovin-max-ecpm-dropped", "topon-ecpm-fill-rate-diagnosis"]
  },
  {
    slug: "topon-ecpm-fill-rate-diagnosis",
    title: "TopOn eCPM & Fill Rate Drop Diagnosis Guide (2027): Overseas & Hybrid Stacks",
    description:
      "Diagnose TopOn (Taku) mediation eCPM, fill rate, and show rate drops across AdMob, Mintegral, Pangle, AppLovin, and Unity Ads using browser-local CSV diagnosis.",
    metaTitle: "TopOn eCPM & Fill Rate Drop Diagnosis Guide (2027)",
    metaDescription:
      "Fix TopOn (Taku) ad revenue, fill rate, and eCPM drops. Separate bidding vs waterfall timeouts, GEO mix shifts, and Pangle/Mintegral/AdMob performance locally.",
    eyebrow: "TopOn Mediation",
    intro:
      "TopOn (Taku) is widely used by APAC and overseas mobile game studios running hybrid AdMob, AppLovin, Mintegral, Pangle, and Unity stacks. Because TopOn gives granular control over waterfall groups, timeouts, and regional traffic rules, diagnosing a revenue drop starts with separating group-level fill from country mix.",
    directAnswer: [
      "In TopOn reports, compare Ad Requests, Fill Rate, Show Rate (Impressions / Fills), and eCPM by Traffic Group (GEO) and Ad Source across two matched 7-day periods.",
      "Most TopOn fill drops trace back to tight waterfall timeout settings, stale manual floor prices after Q4→Q1 transitions, or a single key APAC bidder (Pangle/Mintegral/AdMob) encountering SDK or app-ads.txt issues."
    ],
    formula: {
      expression: "TopOn Placement Revenue = Requests × Fill Rate × Show Rate × (Weighted eCPM / 1,000)",
      explanation:
        "TopOn explicitly exposes both Fill Rate and Show Rate per placement — checking which of those two moved first cuts troubleshooting time in half."
    },
    diagnosticTable: {
      title: "TopOn (Taku) Anomaly Triage Matrix",
      columns: ["Observed TopOn Metric", "Likely Cause", "First Check"],
      rows: [
        {
          cells: [
            "Fill rate down on Tier-1 traffic group only",
            "Manual waterfall floor left too high after seasonal eCPM shift",
            "Test dynamic/bidding priority and relax static floors"
          ],
          guide: { slug: "revenue-dropped-after-changing-price-floors", label: "Price-floor trade-off guide" }
        },
        {
          cells: [
            "Fill rate stable, Show Rate down >15%",
            "Aggressive multi-layer waterfall caching or short timeout discarding loaded ads",
            "Audit TopOn preload count, cache expiration, and timeout ms"
          ],
          guide: { slug: "admob-show-rate-dropped", label: "Show-rate guide" }
        },
        {
          cells: [
            "Blended eCPM down while US/JP/TW stable",
            "Southeast Asia (ID/VN/PH) or India traffic share surged",
            "Split TopOn report by Country before changing global waterfall rules"
          ],
          guide: { slug: "country-mix-blended-ecpm", label: "Country mix guide" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Optimizing overseas APAC & Tier-1 stacks on TopOn",
        paragraphs: [
          "For overseas titles targeting both Tier-1 (US, JP, KR, TW) and Tier-3 (ID, VN, BR, IN), never share one global waterfall group. Keep dedicated TopOn Traffic Groups for US, JP/KR/TW, Tier-1 EU, and Rest-of-World so floor tuning and bidding timeout limits match each market's clearing price."
        ]
      }
    ],
    caution: {
      title: "TopOn configuration guardrails",
      intro: "Avoid over-fragmenting waterfalls.",
      items: [
        "Too many waterfall price tiers (15+ manual floors) increase request latency and depress Show Rate.",
        "Always validate app-ads.txt for Google, Mintegral, Pangle, AppLovin, and Unity together."
      ]
    },
    checksTitle: "TopOn Diagnosis Checklist",
    checks: [
      "Separate TopOn metrics by Traffic Group (US / JP-KR-TW / EU / SEA-LATAM).",
      "Check Fill Rate vs Show Rate per placement before adjusting waterfall floors.",
      "Inspect per-network revenue share (AdMob, Mintegral, Pangle, AppLovin, Unity).",
      "Validate app-ads.txt lines for all overseas bidders.",
      "Run anonymized TopOn CSV exports through our local CSV Diagnoser."
    ],
    diagnosisTitle: "TopOn takeaway",
    diagnosis:
      "Clean GEO traffic grouping, bidding-first mediation, and disciplined Show Rate monitoring keep TopOn revenue resilient across global markets.",
    nextAction: "Compare your key overseas markets against our 2027 50-Country eCPM Index or download the TopOn CSV template.",
    related: ["country-mix-blended-ecpm", "applovin-max-ecpm-dropped", "unity-levelplay-fill-rate-drop"]
  }
];
