import { DEEPENING_UPGRADES_BY_SLUG, NEW_GUIDES_2027, ZH_GUIDE_SLUGS } from "./seo-guides-2027-expansion";

export type SeoGuideMetric = {
  label: string;
  before?: string;
  after?: string;
  value?: string;
  direction?: string;
};

export type SeoGuideExample = {
  headline: string;
  summary: string;
  metrics: SeoGuideMetric[];
  likelyDriver: string;
  supportingSignals: string[];
};

export type SeoGuideLink = {
  slug: string;
  label: string;
};

export type SeoGuideTable = {
  title: string;
  intro?: string;
  columns: [string, string, string];
  rows: {
    cells: [string, string, string];
    guide?: SeoGuideLink;
  }[];
};

export type SeoGuide = {
  slug: string;
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  eyebrow: string;
  intro: string;
  directAnswer?: string[];
  formula?: {
    expression: string;
    explanation: string;
  };
  definitions?: {
    term: string;
    definition: string;
  }[];
  diagnosticTable?: SeoGuideTable;
  deepDiveSections?: {
    title: string;
    paragraphs: string[];
    links?: SeoGuideLink[];
  }[];
  caution?: {
    title: string;
    intro: string;
    items: string[];
  };
  branchLinks?: {
    title: string;
    intro: string;
    links: SeoGuideLink[];
  };
  example?: SeoGuideExample;
  sections?: {
    title: string;
    text: string;
  }[];
  checksTitle: string;
  checks: string[];
  diagnosisTitle: string;
  diagnosis: string;
  nextAction: string;
  related: string[];
};

export const defaultSeoGuideExample: SeoGuideExample = {
  headline: "Sample diagnosis: decompose the change",
  summary: "Illustrative sample data only. Compare two equivalent periods before drawing a conclusion.",
  metrics: [
    { label: "Revenue", value: "Review first", direction: "Start with the outcome" },
    { label: "Next split", value: "Traffic, fill, pricing, and mix" }
  ],
  likelyDriver: "Requires metric decomposition",
  supportingSignals: ["No single metric is enough to identify the cause."]
};

const baseSeoGuides: SeoGuide[] = [
  {
    slug: "why-did-my-admob-revenue-drop",
    title: "Why Did My AdMob Revenue Drop?",
    description:
      "Find why AdMob revenue dropped by tracing impressions, eCPM, match rate, country mix, placement, mediation, ad sources, floors, and timing.",
    metaTitle: "Why Did My AdMob Revenue Drop?",
    metaDescription:
      "Find why AdMob revenue dropped by tracing impressions, eCPM, match rate, country mix, placement, mediation, ad sources, floors, and timing.",
    eyebrow: "AdMob revenue drop",
    intro:
      "An AdMob revenue drop is the final symptom, not the diagnosis. Find the metric that moved first, isolate the smallest affected segment, and then choose one check that can confirm or reject the leading explanation.",
    directAnswer: [
      "Start by comparing two equivalent periods and decomposing revenue into impressions and weighted eCPM. If impressions moved first, investigate traffic and ad opportunities. If impressions stayed stable, split weighted eCPM by country, format, placement, ad source, and time. Match rate and fill rate help explain how requests became monetizable impressions, but they are not interchangeable and should not be treated as the same metric.",
      "Do not begin with a floor change, mediation rebuild, or SDK rollback just because revenue is lower. Those actions can alter several signals at once and erase the evidence you need. A useful diagnosis identifies when the decline began, which metric led it, where it is concentrated, and what changed near that boundary. The flow below turns a broad revenue question into a limited next check."
    ],
    formula: {
      expression: "Revenue ≈ Impressions × weighted eCPM ÷ 1,000",
      explanation:
        "This is a diagnostic relationship, not a revenue forecast or guarantee. Use weighted eCPM for the same impressions represented in the revenue total; a simple average of country, format, or ad-unit eCPMs can give the wrong answer."
    },
    diagnosticTable: {
      title: "What changed first?",
      intro:
        "Use the first confirmed movement to choose a branch. A later change may be an effect rather than the cause.",
      columns: ["First signal", "Likely direction", "Follow this branch"],
      rows: [
        {
          cells: ["Impressions fell while eCPM stayed near normal", "Traffic, ad opportunities, show rate, or timing", "Trace the impression loss before changing price settings."],
          guide: { slug: "admob-impressions-dropped-ecpm-normal", label: "Diagnose falling impressions" }
        },
        {
          cells: ["Impressions stayed stable while weighted eCPM fell", "Country, format, placement, source, period, or demand mix", "Separate the pricing and mix components."],
          guide: { slug: "admob-ecpm-dropped-impressions-stable", label: "Diagnose stable impressions and lower eCPM" }
        },
        {
          cells: ["Match rate fell before revenue", "Serving restrictions, consent, request quality, segment mix, or integration", "Compare matched requests with ad requests."],
          guide: { slug: "admob-match-rate-dropped", label: "Diagnose a match-rate drop" }
        },
        {
          cells: ["Blended eCPM fell while segment eCPMs looked stable", "Country share changed", "Rebuild the weighted country view."],
          guide: { slug: "country-mix-blended-ecpm", label: "Check country mix" }
        },
        {
          cells: ["Fill weakened after a mediation update", "Rollout, adapter, mapping, source eligibility, or configuration", "Anchor the comparison to the release boundary."],
          guide: { slug: "fill-rate-dropped-after-mediation-update", label: "Check the mediation update" }
        },
        {
          cells: ["Revenue fell after floor changes", "Higher price per served impression may not offset lost volume", "Compare total revenue and fill, not eCPM alone."],
          guide: { slug: "revenue-dropped-after-changing-price-floors", label: "Review the floor change" }
        },
        {
          cells: ["One source lost fill or contribution", "Source-specific eligibility, mapping, credentials, adapter, or demand", "Keep the investigation at source and segment level."],
          guide: { slug: "one-ad-source-stopped-filling", label: "Diagnose the ad source" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Read the outcome as a chain of signals",
        paragraphs: [
          "Revenue combines quantity and value. Impressions describe served ad volume, while weighted eCPM describes the revenue value of those impressions. Upstream, requests, match rate, fill rate, and show behavior explain whether available ad opportunities became impressions. Traffic volume, session depth, placement exposure, consent, serving status, and mediation eligibility can all affect that chain. Looking only at the final revenue line hides which link actually weakened.",
          "Write a short timeline before opening dozens of reports: the last normal date, the first clearly abnormal date, app releases, consent or CMP changes, mediation changes, floor experiments, traffic campaigns, live events, holidays, and account notices. The timeline does not prove causation. It limits the candidates and tells you which before-and-after periods can be compared without mixing unrelated states."
        ]
      },
      {
        title: "Compare periods that answer the same question",
        paragraphs: [
          "Use equal-length windows with the same weekdays whenever possible. A Monday-to-Wednesday window should not be compared with a weekend, and a partial current day should not be compared with a completed day. Check reporting timezone, data latency, currency, and whether both periods include the same apps and ad units. If a holiday, sports event, school schedule, or user-acquisition campaign changed usage patterns, add a second reference period instead of forcing one misleading comparison.",
          "Record both absolute values and rates. A match rate can decline while matched requests stay flat if requests grew quickly. eCPM can rise while revenue falls if impression volume collapses. Blended eCPM can fall even though every major country is stable when more impressions come from lower-value markets. The absolute numerator, denominator, and mix are what make a rate interpretable."
        ]
      },
      {
        title: "Find the smallest segment that still contains the drop",
        paragraphs: [
          "Start broad, then split in a fixed order: app, country, format, placement or ad unit, ad source, app version, and time. Stop when the decline becomes concentrated enough to test. If one rewarded placement in one country explains most of the loss, a global mediation rewrite is disproportionate. If every app, format, country, and source moves at the same boundary, look for account-wide serving, consent, reporting, or broad demand factors.",
          "Use contribution as well as percentage change. A tiny placement can show a dramatic percentage decline without explaining the revenue total. Rank segments by the amount of lost revenue or impressions they contribute, then inspect the largest contributors first. This keeps the diagnosis tied to the business outcome without treating sample data or generic thresholds as a benchmark."
        ]
      },
      {
        title: "Read each branch without jumping to a fix",
        paragraphs: [
          "An impressions-first decline points toward fewer users, shorter sessions, fewer eligible opportunities, lower show rate, changed placement exposure, or timing. A weighted-eCPM-first decline with stable impressions points toward demand or a shift in country, format, placement, source, or period mix. A match-rate decline points upstream of impressions, but still requires segment evidence before you label it a policy, consent, or mediation problem.",
          "A change that began immediately after a release deserves a controlled comparison, not an automatic rollback. Compare affected and unaffected app versions, placements, or sources. If only one source changed, inspect its mapping, eligibility, adapter state, credentials, and contribution. If a floor experiment preceded the loss, compare the revenue gained from higher prices with the revenue lost from fewer matched or served impressions."
        ]
      },
      {
        title: "Turn evidence into one next action",
        paragraphs: [
          "State the working diagnosis in one sentence: what changed, where, when, and what evidence supports it. Then choose the smallest next check that could disprove it. For example: ‘Revenue fell because rewarded impressions declined in one country after version 4.2; compare request and show behavior for versions 4.1 and 4.2.’ This is more useful than ‘AdMob performance is down’ because it defines an observable decision boundary.",
          "Preserve a control segment and change one variable at a time. Document the expected signal, the observation window, and the rollback condition before acting. If the next check does not support the hypothesis, return to the table and take the next evidence-backed branch. A diagnosis is complete enough to act when the proposed change matches the affected scope and you can tell whether it improved the leading metric."
        ]
      }
    ],
    caution: {
      title: "What not to change first",
      intro:
        "Keep the evidence stable until you know which branch explains the loss. Avoid broad changes that alter several metrics together.",
      items: [
        "Do not raise or remove price floors across every country and format based only on blended eCPM.",
        "Do not rebuild mediation or disable multiple ad sources before identifying the affected source and segment.",
        "Do not roll back an SDK or app release without comparing affected and unaffected versions.",
        "Do not change placement frequency, consent flow, and serving configuration in the same test.",
        "Do not treat the illustrative sample as a benchmark, forecast, or customer result."
      ]
    },
    branchLinks: {
      title: "Follow the evidence into a focused guide",
      intro:
        "Each guide below continues one diagnostic branch without repeating this overview.",
      links: [
        { slug: "admob-impressions-dropped-ecpm-normal", label: "Impressions dropped but eCPM stayed normal" },
        { slug: "admob-ecpm-dropped-impressions-stable", label: "eCPM dropped but impressions stayed stable" },
        { slug: "admob-match-rate-dropped", label: "Match rate dropped" },
        { slug: "country-mix-blended-ecpm", label: "Country mix changed blended eCPM" },
        { slug: "fill-rate-dropped-after-mediation-update", label: "Fill rate dropped after a mediation update" },
        { slug: "revenue-dropped-after-changing-price-floors", label: "Revenue dropped after changing price floors" },
        { slug: "one-ad-source-stopped-filling", label: "One ad source stopped filling" }
      ]
    },
    example: {
      headline: "Sample diagnosis: mix and demand changed",
      summary: "Illustrative sample data only. Stable impressions rule out a broad traffic loss, while pricing and GEO mix moved together.",
      metrics: [
        { label: "Revenue", before: "$420", after: "$292", direction: "Down" },
        { label: "Impressions", value: "Broadly stable" },
        { label: "Weighted eCPM", value: "Down" },
        { label: "High-value GEO share", value: "Down" }
      ],
      likelyDriver: "Country mix and demand change",
      supportingSignals: ["Impression volume stayed stable.", "Weighted eCPM and high-value GEO share both declined."]
    },
    checksTitle: "AdMob Revenue Drop Diagnostic Flow",
    checks: [
      "Confirm the reporting window. Compare equal-length, completed periods with the same weekdays, timezone, apps, ad units, and currency.",
      "Ask whether impressions changed first. If they fell, trace traffic, ad opportunities, show behavior, placement exposure, and timing.",
      "If impressions stayed stable, compare weighted eCPM and then split it by country, format, placement, source, and period.",
      "Check match rate and fill rate with their underlying requests and matched or filled counts; do not use the terms interchangeably.",
      "Locate the smallest segment that still contains most of the loss, and rank segments by contribution rather than percentage change alone.",
      "Mark what changed near the start: release, CMP, serving notice, mediation, source, floor, campaign, event, or traffic mix.",
      "Choose one next check that can confirm or reject the leading explanation while preserving a control segment."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If impressions and upstream serving signals stayed stable while weighted eCPM declined across comparable segments, demand or auction value is a credible direction. If impressions, match rate, fill rate, country share, or one source moved first, follow that upstream change instead of calling the whole decline an eCPM problem.",
    nextAction: "Write one falsifiable diagnosis and test the smallest affected segment with one controlled change.",
    related: ["admob-match-rate-dropped", "country-mix-blended-ecpm", "admob-revenue-drop-live-events"]
  },
  {
    slug: "admob-match-rate-dropped",
    title: "AdMob Match Rate Dropped: What Should You Check?",
    description:
      "Diagnose an AdMob match rate drop by checking requests, serving limits, consent, GEO and format changes, mediation, SDK updates, and ad sources.",
    metaTitle: "AdMob Match Rate Dropped: What to Check",
    metaDescription:
      "Diagnose an AdMob match rate drop by checking requests, serving limits, consent, GEO and format changes, mediation, SDK updates, and ad sources.",
    eyebrow: "Match rate diagnosis",
    intro:
      "A falling AdMob match rate means a smaller share of ad requests received a matched ad. Confirm the denominator, locate the affected segment, and check serving, consent, release, mediation, and source changes before altering monetization settings.",
    directAnswer: [
      "First confirm that the decline appears in comparable, completed periods and that ad requests did not change in a way that distorts the rate. Then split match rate into the smallest useful segments: country, format, placement or ad unit, app version, ad source, and time. A broad decline and a one-country decline point to different investigations, even when the account-level chart looks identical.",
      "Match rate is an upstream serving signal, not a synonym for fill rate or show rate. A request can be matched and still not become a shown impression. Use the counts behind each rate, mark the exact start of the decline, and compare that boundary with account restrictions, consent changes, app or SDK releases, mediation updates, source eligibility, and traffic mix."
    ],
    formula: {
      expression: "Match rate = matched requests / ad requests",
      explanation:
        "Read the numerator and denominator with the percentage. If ad requests rise rapidly while matched requests stay flat, match rate falls even though the number of matched requests did not. If both matched requests and the rate fall, the revenue risk is more direct."
    },
    definitions: [
      {
        term: "Match rate is not fill rate",
        definition:
          "Match rate describes the share of AdMob ad requests that received a matched ad. Fill rate can be defined differently across mediation platforms and reports, so verify the product's numerator and denominator before comparing it with AdMob match rate."
      },
      {
        term: "Match rate is not show rate",
        definition:
          "Show rate concerns what happened after an ad was available: whether a matched or loaded ad produced an impression. A placement or app-flow issue can reduce shown impressions while match rate remains stable."
      },
      {
        term: "A rate is not a volume",
        definition:
          "Always keep ad requests and matched requests next to the percentage. Rate movement without the supporting counts can exaggerate a mix change or hide the segment that contributes most of the loss."
      }
    ],
    diagnosticTable: {
      title: "Read the signal before choosing a cause",
      intro:
        "These patterns narrow the first check; they do not prove a root cause on their own.",
      columns: ["Signal", "Likely direction", "First check"],
      rows: [
        {
          cells: ["Requests stable, match rate down", "Fewer requests are receiving matched ads", "Check matched-request volume, serving notices, consent, then country and format concentration."]
        },
        {
          cells: ["Only one country declined", "GEO demand, consent, traffic quality, or country mix", "Compare the same format, placement, app version, and source inside that country."]
        },
        {
          cells: ["Decline starts after an SDK or mediation release", "Integration, adapter, mapping, rollout, or version-specific behavior", "Compare affected and unaffected app versions and inspect the release timeline."],
          guide: { slug: "fill-rate-dropped-after-mediation-update", label: "Check the mediation branch" }
        },
        {
          cells: ["Decline starts after a floor change", "Eligibility or served volume changed with pricing configuration", "Compare match, fill, impressions, weighted eCPM, and total revenue for the changed segments."],
          guide: { slug: "revenue-dropped-after-changing-price-floors", label: "Review the floor change" }
        },
        {
          cells: ["One ad source declined", "Source mapping, credentials, adapter, eligibility, or source demand", "Inspect the source by country, format, ad unit, and version before changing the whole stack."],
          guide: { slug: "one-ad-source-stopped-filling", label: "Diagnose the source" }
        },
        {
          cells: ["Match rate stable, impressions down", "The break is probably after matching or outside serving", "Check show behavior, placement opportunities, sessions, traffic, and timing."],
          guide: { slug: "admob-impressions-dropped-ecpm-normal", label: "Trace the impression loss" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Establish the real start and size of the decline",
        paragraphs: [
          "Compare equal-length windows with the same weekdays and reporting timezone. Exclude partial days and allow for normal reporting latency. Record ad requests, matched requests, match rate, impressions, weighted eCPM, and revenue for both periods. This makes it possible to distinguish a percentage change caused by a larger denominator from a real loss of monetizable request volume.",
          "Mark the last normal interval and first abnormal interval as precisely as the data allows. Add account or policy notices, consent changes, app releases, SDK or adapter updates, mediation configuration, app-ads.txt changes, traffic campaigns, and unusual events to the timeline. Timing creates a candidate, not proof; validate it with affected and unaffected segments."
        ]
      },
      {
        title: "Segment until the broad average becomes specific",
        paragraphs: [
          "Start with country and format because both can carry large differences in demand and serving behavior. Continue through placement or ad unit, app version, ad source, and hour or day. Keep the same request definition and time window in every split. If one segment contains most of the lost matched requests, focus there instead of trying to explain the account-wide average.",
          "Rank segments by lost matched requests or lost revenue contribution, not percentage decline alone. A new low-volume placement may show a severe percentage drop yet contribute little to the total. Conversely, a modest change in a high-volume country can explain most of the loss. Blended rates are useful alerts, but segmented counts locate the work."
        ]
      },
      {
        title: "Check restrictions, consent, and traffic context",
        paragraphs: [
          "Review the Policy center and any ad-serving-limit messages without assuming every decline is a policy event. Confirm whether the affected apps, countries, or ad units match the scope of the notice. For EEA, UK, and Switzerland traffic, place CMP or consent changes on the timeline and compare consent-eligible segments consistently. Do not infer consent status from country-level rate movement alone.",
          "Inspect unexpected request growth, acquisition-source shifts, and suspicious traffic concentrations. A surge of requests from a new source or region can lower the blended match rate even if established segments remain stable. Keep traffic-quality claims evidence-based: report the observable request and segment change first, then investigate validation or serving evidence through the appropriate platform tools."
        ]
      },
      {
        title: "Use releases and mediation changes as testable boundaries",
        paragraphs: [
          "If the decline begins near an app, SDK, adapter, or mediation release, compare old and new app versions over the same countries, formats, placements, and sources. Look for changed ad-unit mappings, initialization order, request timing, consent handoff, adapter state, or rollout coverage. A version-specific split is stronger evidence than a release date that merely happens to be nearby.",
          "When mediation is involved, confirm which report defines each rate. A network's fill metric, the mediation platform's fill metric, and AdMob match rate may cover different stages or inventories. Use source-level requests, responses or fills, impressions, and revenue together. Continue with the mediation-update guide when the change aligns with a rollout, or the source guide when one source is isolated."
        ],
        links: [
          { slug: "fill-rate-dropped-after-mediation-update", label: "Diagnose fill after a mediation update" },
          { slug: "one-ad-source-stopped-filling", label: "Diagnose one ad source that stopped filling" }
        ]
      },
      {
        title: "How to interpret the combined evidence",
        paragraphs: [
          "A broad match-rate decline with stable requests and a simultaneous serving notice supports a serving investigation. A decline isolated to consent-sensitive traffic after a CMP change supports a consent-flow comparison. A version-specific decline after an integration update supports an implementation check. A one-source decline supports a source-level review. None of these conclusions should be generalized beyond the segment in which the evidence appears.",
          "If match rate is stable but impressions and revenue are down, stop trying to repair match rate. The loss may be in traffic, ad opportunities, load-to-show behavior, placement exposure, or timing. If match rate is down but weighted eCPM on served impressions is stable, quantify whether fewer matched requests explain the revenue gap before attributing the outcome to pricing."
        ],
        links: [
          { slug: "why-did-my-admob-revenue-drop", label: "Return to the complete revenue-drop flow" }
        ]
      },
      {
        title: "Turn the finding into a controlled next check",
        paragraphs: [
          "Summarize the evidence in one sentence that includes time, segment, and leading metric. For example: ‘Matched requests fell in rewarded ads for version 3.8 in two countries immediately after the adapter rollout, while other versions stayed stable.’ Then choose a check that could falsify that statement, such as validating mappings and request logs for the affected version against a control.",
          "Define the expected signal and observation window before changing anything. Preserve one unaffected segment when possible, change one variable, and record the outcome in the same metrics used for diagnosis. If the test fails to improve matched-request volume or exposes a different boundary, revert the experimental change and follow the next supported branch."
        ]
      }
    ],
    caution: {
      title: "What not to change first",
      intro:
        "Avoid changes that disturb the denominator, serving path, and price signal at the same time.",
      items: [
        "Do not change multiple mediation groups, adapters, or ad sources in one diagnostic test.",
        "Do not raise or remove global price floors solely because match rate fell.",
        "Do not roll back every SDK or app version without a version-specific comparison.",
        "Do not redesign placements or request frequency before confirming whether the break is matching or showing.",
        "Do not label traffic invalid, consent broken, or serving restricted without supporting segment or platform evidence."
      ]
    },
    example: {
      headline: "Sample diagnosis: fewer requests matched",
      summary: "Illustrative sample data only. Request volume grew slightly, but the match-rate loss reduced the number of monetizable requests.",
      metrics: [
        { label: "Requests", before: "120,000", after: "123,000", direction: "Stable" },
        { label: "Match rate", before: "78%", after: "51%", direction: "Down" },
        { label: "eCPM", before: "$6.20", after: "$6.10", direction: "Near stable" },
        { label: "Revenue", value: "Meaningfully down" }
      ],
      likelyDriver: "Lower matched requests",
      supportingSignals: ["Requests did not fall.", "Pricing stayed close to the prior period."]
    },
    checksTitle: "A seven-step diagnostic order",
    checks: [
      "Build comparable time windows: equal length, same weekdays and timezone, completed data, and the same app and inventory scope.",
      "Read ad requests, matched requests, match rate, impressions, weighted eCPM, and revenue together before interpreting the percentage.",
      "Find the smallest affected segment across country, format, placement or ad unit, app version, source, and time.",
      "Check Policy center and serving limits, then place CMP or consent changes beside the affected GEO and start time.",
      "Compare the decline boundary with app releases, SDK or adapter updates, mediation configuration, and app-ads.txt changes.",
      "Inspect ad sources one at a time for mapping, eligibility, adapter state, demand, and lost contribution.",
      "Change one variable, preserve a control, define the expected signal, and measure matched-request volume as well as the rate."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If requests stay comparable while matched requests fall across many segments, investigate broad serving, consent, integration, or traffic changes. If the decline is isolated, keep the conclusion inside that country, format, placement, version, or source. If match rate stays stable, follow the downstream impression or pricing signal instead.",
    nextAction: "Document the smallest affected segment and run one check that could disprove the leading cause.",
    related: ["why-did-my-admob-revenue-drop", "fill-rate-dropped-after-mediation-update", "one-ad-source-stopped-filling"]
  },
  {
    slug: "admob-ecpm-dropped-impressions-stable",
    title: "AdMob eCPM Dropped but Impressions Stayed Stable",
    description:
      "Diagnose an AdMob eCPM drop with stable impressions by separating country, format, placement, ad source, time period, and demand changes.",
    metaTitle: "AdMob eCPM Dropped but Impressions Stayed Stable",
    metaDescription:
      "Diagnose an AdMob eCPM drop with stable impressions by separating country, format, placement, ad source, time period, and demand changes.",
    eyebrow: "Stable impressions, lower eCPM",
    intro:
      "When impressions stay stable but AdMob eCPM falls, revenue usually follows the lower value per thousand impressions. The next task is to separate broad demand movement from a country, format, placement, source, or period mix shift.",
    directAnswer: [
      "Confirm first that total impressions are genuinely stable across two comparable, completed periods. Then use weighted eCPM for the same impression set as revenue and split it in a fixed order: country, format, placement or ad unit, ad source, and time. If the decline disappears inside those segments, the blended average is hiding a mix shift. If comparable segments decline together, broader demand or auction value becomes a more credible direction.",
      "Do not assume lower eCPM means an SDK defect or that a higher floor will restore revenue. eCPM is an outcome of served impressions, their markets and formats, source contribution, auction conditions, and timing. The diagnostic goal is to find where the lower value entered the total before changing the serving configuration."
    ],
    formula: {
      expression: "Revenue ≈ Impressions × eCPM ÷ 1,000",
      explanation:
        "This relationship is for decomposition, not a forecast or earnings promise. Use weighted eCPM: total revenue divided by total impressions and multiplied by 1,000. A simple average of segment eCPMs gives each segment equal weight even when their impression volumes differ."
    },
    definitions: [
      {
        term: "Stable impressions define this diagnostic branch",
        definition:
          "A small normal fluctuation can be acceptable, but the impression total should be close enough that lower value per thousand impressions explains most of the revenue movement. If impressions also fell materially, diagnose both quantity and value instead of forcing the case into an eCPM-only explanation."
      },
      {
        term: "Weighted eCPM is the relevant blended measure",
        definition:
          "Recalculate from total revenue and impressions for the exact scope and period. Do not average displayed country or ad-unit eCPMs unless you weight each segment by its impressions."
      }
    ],
    diagnosticTable: {
      title: "Five patterns that change the diagnosis",
      intro:
        "Use the pattern that survives segmentation; the account-level blended decline is only the starting alert.",
      columns: ["Signal", "Likely direction", "First check"],
      rows: [
        {
          cells: ["Most comparable countries and formats fell", "Broad demand, auction, seasonal, or period effect", "Verify the same placements and sources, then compare a second reference period."]
        },
        {
          cells: ["Only some countries fell", "GEO-specific demand or traffic-quality change", "Hold format and placement constant inside each affected country."],
          guide: { slug: "country-mix-blended-ecpm", label: "Inspect country mix" }
        },
        {
          cells: ["Segment eCPMs are stable but blended eCPM fell", "More impressions came from lower-value segments", "Rebuild weighted country, format, placement, and source contributions."],
          guide: { slug: "country-mix-blended-ecpm", label: "Rebuild the weighted mix" }
        },
        {
          cells: ["Only one format or placement fell", "Format-specific demand, exposure, user mix, or source contribution", "Compare that format by country, ad unit, source, and app version."]
        },
        {
          cells: ["Impressions also changed materially", "This is not a stable-impressions-only case", "Decompose the impression change before attributing the full revenue loss to eCPM."],
          guide: { slug: "admob-impressions-dropped-ecpm-normal", label: "Diagnose the impression branch" }
        }
      ]
    },
    deepDiveSections: [
      {
        title: "Confirm the comparison before explaining it",
        paragraphs: [
          "Use equal-length, completed windows with the same weekdays, reporting timezone, apps, ad units, and currency. Avoid comparing a partial day with a full day. Mark holidays, large live events, campaign shifts, and reporting delays. If the decline appears only against one unusual reference period, add a second normal period before treating it as a sustained change.",
          "Calculate total revenue, total impressions, and weighted eCPM for both windows. Quantify how much of the revenue gap the eCPM change would explain at the observed impression volume. The formula is approximate because reporting adjustments and metric definitions can differ, but it prevents an impression loss from being mislabeled as a pure pricing problem."
        ]
      },
      {
        title: "Split 1: country",
        paragraphs: [
          "Compare each major country's impressions, revenue, and weighted eCPM, then calculate its share of total impressions. Two different effects can lower the blend: eCPM can fall inside a country, or a lower-value country can gain impression share while country-level eCPMs remain stable. Keep these effects separate because one points toward GEO demand and the other toward traffic mix.",
          "Rank countries by their contribution to the lost revenue, not only by percentage change. A small country with a dramatic fall may matter less than a modest decline in the largest market. Hold format and placement constant when possible so a changed rewarded-versus-banner mix does not masquerade as a country effect."
        ],
        links: [
          { slug: "country-mix-blended-ecpm", label: "See how country mix changes blended eCPM" }
        ]
      },
      {
        title: "Split 2: format",
        paragraphs: [
          "Separate rewarded, interstitial, banner, native, and other formats. They represent different inventory, user moments, and auction values, so a shift in format share can move blended eCPM while the experience inside each format is stable. Compare the same format inside the same countries before deciding that demand moved everywhere.",
          "If one format fell broadly, continue by placement and source within that format. Check whether its country share, app version, or traffic source changed. Do not use a higher-performing format's eCPM as the expected benchmark for another format; the purpose is before-and-after diagnosis within comparable inventory."
        ]
      },
      {
        title: "Split 3: placement and ad unit",
        paragraphs: [
          "A stable format average can hide movement between placements. One rewarded placement may appear earlier in the user journey, reach a different user cohort, or receive a larger share of impressions after a product change. Compare placement-level impressions, revenue, weighted eCPM, show behavior, and app version without assuming that attention or auction value stayed constant.",
          "Look for the smallest placement or ad-unit group that contains most of the decline. If a release changed frequency, trigger timing, or screen exposure, keep the evidence scoped to that placement. A placement shift can alter both user mix and source competition even when total impressions remain stable."
        ]
      },
      {
        title: "Split 4: ad source",
        paragraphs: [
          "For mediated inventory, compare source-level impressions, revenue, and contribution share. A high-value source may contribute fewer impressions while lower-value sources replace the volume, leaving total impressions stable but reducing weighted eCPM. That is a source-mix explanation, not proof that every source's auction value declined.",
          "If one source changed, inspect its affected countries, formats, placements, mappings, adapter state, eligibility, and time boundary. Keep rate definitions consistent across reports. Do not remove several sources at once; that changes competition and makes the original source contribution impossible to observe cleanly."
        ]
      },
      {
        title: "Split 5: time and period",
        paragraphs: [
          "Compare hour of day, day of week, and equivalent seasonal periods. Advertiser demand and user mix can move within a day even when daily impressions are unchanged. A daily blend may fall because more impressions were served in lower-value hours. Check whether the decline is continuous, limited to certain hours, or aligned with a holiday, event, month boundary, or campaign change.",
          "Use more than one reference period when seasonality is plausible. A year-over-year comparison can add context, but only if app scale, countries, formats, and placements remain comparable. The objective is not to find a universal seasonal benchmark; it is to see whether the affected segments moved together at a shared boundary."
        ]
      },
      {
        title: "Turn the split into a diagnosis",
        paragraphs: [
          "Summarize the surviving pattern with scope and timing. ‘Weighted eCPM fell’ is an alert. ‘Rewarded eCPM fell across the three largest countries after the month boundary while source shares and placements stayed stable’ is a testable demand direction. ‘Country eCPMs stayed stable, but lower-value GEOs gained twelve points of impression share’ is a mix diagnosis. These statements lead to different next checks.",
          "Choose one action that matches the affected scope and could disprove the explanation. Preserve a control country, format, placement, or source when possible. Define the expected signal and observation window, then track total revenue alongside eCPM so a higher price metric does not conceal lost volume elsewhere."
        ],
        links: [
          { slug: "why-did-my-admob-revenue-drop", label: "Use the full AdMob revenue-drop flow" },
          { slug: "revenue-dropped-after-changing-price-floors", label: "Review revenue after a price-floor change" }
        ]
      }
    ],
    caution: {
      title: "What not to do",
      intro:
        "Keep the comparison interpretable until the decline has a segment and a time boundary.",
      items: [
        "Do not average segment eCPMs without weighting them by impressions.",
        "Do not raise global floors simply to make the displayed eCPM higher; measure fill, impressions, and total revenue together.",
        "Do not mix countries, formats, placements, and app versions differently across the two periods.",
        "Do not change mediation sources, SDKs, placement frequency, and floors in the same experiment.",
        "Do not treat illustrative sample values as a benchmark, forecast, or customer result."
      ]
    },
    example: {
      headline: "Sample diagnosis: lower auction value",
      summary: "Illustrative sample data only. Impression volume and fill stayed stable while weighted eCPM declined.",
      metrics: [
        { label: "Impressions", before: "510,000", after: "505,000", direction: "Stable" },
        { label: "Weighted eCPM", before: "$8.10", after: "$5.90", direction: "Down" },
        { label: "Fill rate", value: "Broadly stable" },
        { label: "Revenue", value: "Down with pricing" }
      ],
      likelyDriver: "Country, format, or demand mix",
      supportingSignals: ["Impressions changed by less than 1%.", "The largest movement was weighted eCPM."]
    },
    checksTitle: "Split the decline in this order",
    checks: [
      "Country: compare eCPM within each GEO and measure how each country's impression share changed.",
      "Format: separate rewarded, interstitial, banner, native, and other formats before reading the blend.",
      "Placement or ad unit: isolate the screen, trigger, app version, and user cohort where value changed.",
      "Ad source: compare source-level eCPM, impressions, revenue, and contribution share for mediated inventory.",
      "Time and period: compare equivalent weekdays and hours, then check seasonal, event, and campaign boundaries."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If comparable countries, formats, placements, and sources decline together while impressions remain stable, broad demand or auction value is a credible direction. If segment eCPMs remain stable but their impression shares change, the blend is reporting a mix shift. If impressions also move materially, return to the full revenue decomposition.",
    nextAction: "State which segment and boundary explain the weighted decline, then test one scoped variable while tracking total revenue.",
    related: ["country-mix-blended-ecpm", "why-did-my-admob-revenue-drop", "revenue-dropped-after-changing-price-floors"]
  },
  {
    slug: "admob-revenue-drop-live-events",
    title: "Why AdMob revenue can drop during live events even when eCPM is normal",
    description:
      "Learn why sports events, holidays, exams, work schedules, and time-of-day behavior can reduce AdMob impressions during peak hours even when eCPM and match rate look stable.",
    metaTitle: "AdMob revenue drops during live events",
    metaDescription:
      "Diagnose AdMob revenue drops caused by peak-hour traffic changes, live events, holidays, or time-of-day behavior before changing eCPM floors or mediation.",
    eyebrow: "Time-of-day diagnosis",
    intro:
      "A revenue drop can look like a monetization problem at first. But if impressions fall during the app's normal peak hours while eCPM and match rate stay stable, the issue may be user behavior, not ad demand.",
    example: {
      headline: "Sample diagnosis: event-window behavior shifted",
      summary: "Illustrative sample data only. The decline is concentrated in the usual peak window instead of appearing across the full day.",
      metrics: [
        { label: "Peak-hour impressions", value: "Down" },
        { label: "Rewarded placement usage", value: "Down" },
        { label: "eCPM", value: "Stable" },
        { label: "Country / session mix", value: "Changed" }
      ],
      likelyDriver: "Event-driven traffic behavior",
      supportingSignals: ["Off-peak performance remained close to normal.", "Players reached fewer rewarded moments during the event window."]
    },
    sections: [
      {
        title: "Why daily revenue can be misleading",
        text:
          "Daily totals hide when the movement happened. A short drop during the app's strongest monetization window can reduce revenue even if the rest of the day looks normal."
      },
      {
        title: "Check hourly impressions before changing mediation",
        text:
          "Before changing floors, SDKs, or ad source settings, compare hourly impressions and impressions per user. If the drop is concentrated in a peak window, the ad stack may not be the first suspect."
      },
      {
        title: "Compare event days vs normal days",
        text:
          "Sports matches, holidays, exams, work schedules, local events, and seasonal behavior can shift audience attention. Compare event days with nearby normal days, not only this week against last week."
      },
      {
        title: "Separate impressions per user from total impressions",
        text:
          "Total impressions can fall because fewer users visited, or because active users saw fewer ad moments. Impressions per user helps separate traffic volume from session behavior."
      },
      {
        title: "When it is probably not an eCPM problem",
        text:
          "If eCPM, match rate, and fill rate stay mostly stable while peak-hour impressions drop, the most likely driver is audience behavior rather than demand collapse."
      },
      {
        title: "Try a browser-only CSV diagnosis",
        text:
          "Use anonymized rows to compare affected hours, normal hours, country mix, placement, ad source, and weighted eCPM before deciding what to change."
      }
    ],
    checksTitle: "Practical checklist",
    checks: [
      "Compare normal peak hours vs affected hours.",
      "Compare event days vs non-event days.",
      "Check impressions per user.",
      "Check match rate / fill rate.",
      "Check eCPM by country and placement.",
      "Only then decide whether demand or mediation changed."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If revenue dropped during peak hours but eCPM and match rate stayed stable, the first explanation to test is audience timing. Daily averages can make a behavior shift look like an ad demand problem.",
    nextAction:
      "If your revenue dropped but you are not sure whether the driver is eCPM, fill rate, traffic, country mix, ad source, or time-of-day behavior, try the browser-only demo or send anonymized rows for a free diagnosis.",
    related: ["why-did-my-admob-revenue-drop", "country-mix-blended-ecpm", "mobile-game-ad-revenue-diagnosis-checklist"]
  },
  {
    slug: "country-mix-blended-ecpm",
    title: "Why country mix can make blended eCPM look worse",
    description:
      "Understand how blended eCPM can drop when impressions shift toward lower-eCPM countries, even if top-country eCPM and ad demand remain stable.",
    metaTitle: "Country mix and blended eCPM drops",
    metaDescription:
      "See how traffic shifts toward lower-eCPM countries can pull down blended eCPM, and what to check before changing mediation or ad source settings.",
    eyebrow: "Country mix diagnosis",
    intro:
      "Blended eCPM can drop even when your top-country eCPM is stable. If more impressions shift toward lower-eCPM countries, the average can look worse without a global demand collapse.",
    example: {
      headline: "Sample diagnosis: country mix pulled down the average",
      summary: "Illustrative sample data only. US pricing stayed stable, but its impression share fell as lower-eCPM GEOs gained share.",
      metrics: [
        { label: "US eCPM", before: "$14.20", after: "$14.10", direction: "Stable" },
        { label: "US impression share", before: "58%", after: "31%", direction: "Down" },
        { label: "Lower-eCPM GEO share", before: "24%", after: "49%", direction: "Up" },
        { label: "Blended eCPM", before: "$8.40", after: "$5.90", direction: "Down" }
      ],
      likelyDriver: "Country mix shift",
      supportingSignals: ["Top-GEO pricing barely changed.", "Lower-eCPM GEOs accounted for much more volume."]
    },
    sections: [
      {
        title: "What blended eCPM hides",
        text:
          "Blended eCPM compresses every country, placement, format, and ad source into one average. That makes it useful as a headline metric but risky as a diagnosis."
      },
      {
        title: "Why country mix matters",
        text:
          "A larger share of impressions from lower-eCPM countries can pull the average down even if Tier 1 eCPM is unchanged. The revenue problem may be traffic mix, not demand."
      },
      {
        title: "Compare country-level eCPM before changing global settings",
        text:
          "Changing global floors or mediation rules before splitting by country can make the wrong segment worse. First compare eCPM, impressions, and revenue contribution by GEO."
      },
      {
        title: "Separate Tier 1 trends from blended trends",
        text:
          "If US, UK, CA, or other top GEOs are stable but blended eCPM is lower, inspect whether lower-value GEOs gained impression share."
      },
      {
        title: "What to check before changing mediation",
        text:
          "Review UA campaigns, organic traffic sources, placement exposure by region, and ad source contribution. A source issue and a country-mix issue can look similar in the blended average."
      }
    ],
    checksTitle: "Practical checklist",
    checks: [
      "Compare impressions share by country.",
      "Compare revenue contribution by country.",
      "Check top GEOs separately.",
      "Compare placement exposure by region.",
      "Review UA campaigns and organic traffic sources.",
      "Do not change global mediation settings before separating country mix from source performance."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If country-level eCPM is stable but lower-eCPM GEOs gained share, the blended eCPM drop is probably a mix issue. If the same country and placement dropped across multiple sources, then demand or source pricing becomes more likely.",
    nextAction: "Use the demo or templates to compare country-level eCPM, impression share, and revenue contribution before changing global settings.",
    related: ["admob-ecpm-dropped-impressions-stable", "why-did-my-admob-revenue-drop", "mobile-game-ad-revenue-diagnosis-checklist"]
  },
  {
    slug: "rewarded-ads-fill-rate-dropped",
    title: "Rewarded ads fill rate dropped",
    description:
      "A practical diagnosis flow for rewarded ad fill-rate drops across requests, fills, show rate, placement exposure, mediation, countries, and ad sources.",
    metaTitle: "Rewarded ads fill rate dropped",
    metaDescription:
      "Diagnose rewarded ad fill-rate drops by comparing requests, fills, show rate, placement exposure, country mix, mediation, and ad source performance.",
    eyebrow: "Rewarded ads",
    intro:
      "Rewarded ads often drive a large share of mobile game ad revenue. When fill rate drops, revenue can fall even if player activity and eCPM do not look terrible.",
    example: {
      headline: "Sample diagnosis: rewarded inventory stopped filling",
      summary: "Illustrative sample data only. Players continued requesting rewarded ads, but fewer requests filled and reached a showable state.",
      metrics: [
        { label: "Rewarded requests", value: "Stable" },
        { label: "Rewarded fills", value: "Down" },
        { label: "Show rate", value: "Down" },
        { label: "Source availability", value: "Reduced" }
      ],
      likelyDriver: "Rewarded inventory or mediation issue",
      supportingSignals: ["Placement demand from players stayed stable.", "Fills and show readiness weakened together."]
    },
    checksTitle: "What to inspect",
    checks: [
      "Compare rewarded requests, fills, impressions, and show rate.",
      "Split by country because rewarded demand can differ sharply by GEO.",
      "Check whether placement exposure or reward flow changed.",
      "Review mediation source availability and waterfall / bidding status.",
      "Check timeout, load timing, and whether ads are ready when players ask.",
      "Compare app versions if a release changed the rewarded flow."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If requests are stable but fills drop, start with mediation, source availability, country mix, consent, and platform status. If fills are stable but impressions drop, inspect show rate and placement logic.",
    nextAction: "Separate fill-rate problems from show-rate problems before changing reward placement.",
    related: ["admob-match-rate-dropped", "why-did-my-admob-revenue-drop", "mobile-game-ad-revenue-diagnosis-checklist"]
  },
  {
    slug: "admob-impressions-dropped-ecpm-normal",
    title: "AdMob impressions dropped but eCPM stayed normal",
    description:
      "What to check when AdMob impressions fall while eCPM remains normal, including DAU, sessions, ad requests, placement exposure, show rate, and timing.",
    metaTitle: "AdMob impressions dropped but eCPM stayed normal",
    metaDescription:
      "Diagnose AdMob impression drops with stable eCPM by checking DAU, sessions, requests, placement exposure, show rate, country, and time-of-day patterns.",
    eyebrow: "Impression diagnosis",
    intro:
      "Stable eCPM does not protect revenue if fewer ads are shown. When impressions fall, start with traffic and ad exposure before changing floors, bidders, or mediation settings.",
    example: {
      headline: "Sample diagnosis: fewer ad opportunities",
      summary: "Illustrative sample data only. Pricing stayed normal while audience activity and placement exposure produced fewer impressions.",
      metrics: [
        { label: "Impressions", before: "520,000", after: "340,000", direction: "Down" },
        { label: "eCPM", before: "$6.40", after: "$6.35", direction: "Stable" },
        { label: "DAU / sessions", value: "Down" },
        { label: "Placement exposure", value: "Down" }
      ],
      likelyDriver: "Traffic or placement exposure",
      supportingSignals: ["The eCPM change was negligible.", "DAU or sessions fell in the affected period."]
    },
    sections: [
      {
        title: "Separate fewer users from fewer ad opportunities",
        text:
          "Impressions can fall because DAU or sessions fell, or because active users reached fewer eligible ad moments. Compare impressions per DAU or per session when the data is available."
      },
      {
        title: "Check requests, fills, and show rate in order",
        text:
          "A request drop points to trigger logic or user activity. Stable requests with fewer impressions can point to fill, readiness, visibility, or show-rate behavior instead."
      },
      {
        title: "Find whether the drop is concentrated",
        text:
          "Split impressions by country, placement, ad unit, format, app version, and hour. One affected rewarded placement should not be diagnosed as a global eCPM issue."
      }
    ],
    checksTitle: "First checks",
    checks: [
      "Compare DAU, sessions, and impressions per DAU or session.",
      "Compare ad requests, fills, show rate, and impressions for the same placement.",
      "Check recent product releases, frequency rules, and ad trigger logic.",
      "Split the drop by country, placement, ad unit, format, and app version.",
      "Compare normal peak hours with the affected hours.",
      "Review eCPM only after exposure and serving signals are separated."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If eCPM is stable while impressions drop, the most likely driver is lower traffic or ad exposure. A pricing change becomes more likely only after requests, fills, and placement exposure are stable.",
    nextAction: "Use two comparable periods to find the first upstream signal that changed before changing monetization settings.",
    related: ["why-did-my-admob-revenue-drop", "admob-revenue-drop-live-events", "mobile-game-ad-revenue-diagnosis-checklist"]
  },
  {
    slug: "fill-rate-dropped-after-mediation-update",
    title: "Fill rate dropped after a mediation update",
    description:
      "A diagnosis checklist for fill-rate drops after a mediation update, covering requests, fills, match rate, source availability, SDK releases, floors, and rollout scope.",
    metaTitle: "Fill rate dropped after a mediation update",
    metaDescription:
      "Diagnose a post-update fill-rate drop by comparing requests, fills, match rate, source availability, rollout scope, SDK changes, and price floors.",
    eyebrow: "Mediation update diagnosis",
    intro:
      "A fill-rate drop after a mediation change is a timing signal, not proof that the update caused it. Compare the same segments before and after the rollout, then inspect what changed in serving behavior.",
    example: {
      headline: "Sample diagnosis: serving changed after rollout",
      summary: "Illustrative sample data only. Requests stayed stable, while fills fell in segments using the updated source integration.",
      metrics: [
        { label: "Requests", value: "Stable" },
        { label: "Fills", value: "Down after source update" },
        { label: "Adapter / SDK", value: "Version changed" },
        { label: "Unaffected sources", value: "Stable" }
      ],
      likelyDriver: "Integration or source availability",
      supportingSignals: ["The decline begins at the rollout boundary.", "The affected segment uses the updated adapter or SDK."]
    },
    sections: [
      {
        title: "Confirm the rollout boundary",
        text:
          "Record the app version, SDK version, mediation configuration, and rollout time. A change that began before the rollout needs a different explanation."
      },
      {
        title: "Keep match rate and fill rate separate",
        text:
          "Match rate and fill rate use platform-specific definitions. Compare requests, matched requests when available, fills, and impressions without assuming that one rate proves the behavior of the other."
      },
      {
        title: "Check the source and segment level",
        text:
          "A global average can hide a source, country, format, or ad-unit failure. Look for the smallest segment that changed immediately after the update."
      }
    ],
    checksTitle: "Post-update checks",
    checks: [
      "Compare the same country, placement, and ad source before and after the rollout.",
      "Check requests, matched requests when available, fills, impressions, and show rate separately.",
      "Verify SDK and adapter versions, initialization, consent, and error logging.",
      "Review source availability, bidding or waterfall configuration, and timeout behavior.",
      "Check price-floor and instance changes made near the update.",
      "Avoid changing multiple configuration items until the affected segment is confirmed."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If requests are stable but fills fall in the newly released segments, the update, a source configuration, or a serving condition deserves investigation. If the movement is broad across unchanged versions too, demand or traffic may be the stronger explanation.",
    nextAction: "Build a narrow before/after comparison for the affected version and keep a rollback or controlled test path available.",
    related: ["rewarded-ads-fill-rate-dropped", "one-ad-source-stopped-filling", "admob-match-rate-dropped"]
  },
  {
    slug: "one-ad-source-stopped-filling",
    title: "One ad source stopped filling: what should you check?",
    description:
      "How to diagnose an ad source that stopped filling without confusing a low source-level rate with app-level fill, bidding competition, or revenue contribution.",
    metaTitle: "One ad source stopped filling: what to check",
    metaDescription:
      "Diagnose an ad source that stopped filling by comparing app-level serving, source-level bids, fills, wins, revenue share, configuration, and demand.",
    eyebrow: "Ad source diagnosis",
    intro:
      "A weak source-level fill or match rate does not automatically mean the whole app cannot serve ads. In bidding and waterfall setups, another source may win, fill, or take most of the eligible volume.",
    example: {
      headline: "Sample diagnosis: one source stopped serving",
      summary: "Illustrative sample data only. The app-level loss is concentrated in Source A while the other sources remain stable.",
      metrics: [
        { label: "Source A fills", before: "Normal", after: "Near zero", direction: "Down" },
        { label: "Other sources", value: "Relatively stable" },
        { label: "Total fill", value: "Down" },
        { label: "Revenue", value: "Down" }
      ],
      likelyDriver: "Source-specific serving or configuration",
      supportingSignals: ["Other sources did not show the same break.", "Total fill moved with Source A's loss."]
    },
    sections: [
      {
        title: "Start at the app and ad-unit level",
        text:
          "Check whether app-level requests, fills, impressions, show rate, and revenue actually changed. A source-level decline matters most when it changes total serving or revenue contribution."
      },
      {
        title: "Read source metrics in context",
        text:
          "Compare bids, eligible responses, fills, wins, impressions, revenue share, and eCPM where the platform exposes them. Low source-level volume can be normal when other sources win."
      },
      {
        title: "Verify serving conditions",
        text:
          "Check source status, SDK or adapter initialization, consent, placement mapping, floors, geo availability, and recent changes to the mediation configuration."
      }
    ],
    checksTitle: "Source-level checks",
    checks: [
      "Confirm whether app-level fill, impressions, or revenue also declined.",
      "Compare the source by country, placement, ad unit, format, and app version.",
      "Review bids, fills, wins, impressions, revenue share, and eCPM where available.",
      "Check source status, adapter versions, initialization, consent, and placement mapping.",
      "Review floor rules and mediation changes near the movement.",
      "Do not remove a source only because one platform-specific rate is low."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If app-level serving remains healthy while one bidder loses volume, auction competition or source demand may have shifted. If total fill and revenue fall with that source, its configuration or availability becomes more important to investigate.",
    nextAction: "Document total serving and source contribution before making a source removal, floor, or mediation change.",
    related: ["fill-rate-dropped-after-mediation-update", "admob-match-rate-dropped", "rewarded-ads-fill-rate-dropped"]
  },
  {
    slug: "revenue-dropped-after-changing-price-floors",
    title: "Revenue dropped after changing price floors",
    description:
      "What to check when mobile ad revenue falls after changing price floors, including requests, fills, impressions, eCPM, country mix, source behavior, and rollout scope.",
    metaTitle: "Revenue dropped after changing price floors",
    metaDescription:
      "Diagnose a revenue drop after changing price floors by checking requests, fills, impressions, weighted eCPM, country mix, source behavior, and rollout scope.",
    eyebrow: "Price-floor diagnosis",
    intro:
      "A higher floor can raise the price of some winning impressions while reducing eligible demand or total fills. Diagnose total revenue per request and per impression before deciding whether a floor change helped.",
    example: {
      headline: "Sample diagnosis: the higher floor cost too much fill",
      summary: "Illustrative sample data only. Winning impressions became more valuable, but the loss in filled volume was larger than the eCPM gain.",
      metrics: [
        { label: "Price floor", before: "$5", after: "$9", direction: "Up" },
        { label: "eCPM", before: "$6.80", after: "$8.20", direction: "Up" },
        { label: "Fill rate", before: "73%", after: "41%", direction: "Down" },
        { label: "Revenue", value: "Down" }
      ],
      likelyDriver: "Floor reduced fill more than eCPM improved",
      supportingSignals: ["The eCPM increase did not offset lost volume.", "Fill declined immediately after the floor change."]
    },
    sections: [
      {
        title: "Do not judge only by eCPM",
        text:
          "An eCPM lift can still produce less total revenue if requests, fills, or impressions fall more sharply. Compare revenue, weighted eCPM, fills, and impressions together."
      },
      {
        title: "Check the affected rollout segments",
        text:
          "Compare countries, ad units, formats, and sources that received the floor change against unchanged or comparable segments. Broad averages hide where the trade-off occurred."
      },
      {
        title: "Use comparable windows",
        text:
          "A single day can be distorted by weekday patterns, seasonality, demand budgets, or traffic mix. Use matching periods and record the exact floor and rollout time."
      }
    ],
    checksTitle: "Floor-change checks",
    checks: [
      "Record the previous floor, new floor, rollout time, and affected segments.",
      "Compare requests, fills, impressions, weighted eCPM, and revenue per 1,000 requests before and after.",
      "Split results by country, format, placement or ad unit, and ad source.",
      "Check whether the eCPM lift was offset by lower fills or impressions.",
      "Compare changed segments with a controlled or unchanged segment where possible.",
      "Avoid repeatedly moving floors before the trade-off is visible in the report."
    ],
    diagnosisTitle: "Common interpretation",
    diagnosis:
      "If weighted eCPM rose but total revenue fell, the floor may have reduced the volume of eligible or filled opportunities. If both eCPM and fill fell, source demand, traffic mix, or a broader configuration change may need separate investigation.",
    nextAction: "Use a matching before/after CSV to decide whether the floor changed pricing, fill, traffic composition, or several signals at once.",
    related: ["admob-ecpm-dropped-impressions-stable", "fill-rate-dropped-after-mediation-update", "why-did-my-admob-revenue-drop"]
  },
  {
    slug: "mobile-game-ad-revenue-diagnosis-checklist",
    title: "Mobile game ad revenue diagnosis checklist",
    description:
      "A concise checklist for diagnosing mobile game ad revenue drops across impressions, eCPM, fill rate, country mix, placement, ad source, timing, and releases.",
    metaTitle: "Mobile game ad revenue diagnosis checklist",
    metaDescription:
      "Use a practical checklist to diagnose mobile game ad revenue drops across impressions, eCPM, fill rate, country mix, placements, ad sources, and timing.",
    eyebrow: "Diagnosis checklist",
    intro:
      "Small teams do not need another wall of metrics first. They need to know what changed first, which segment changed most, and what to inspect before making risky monetization changes.",
    example: {
      headline: "Sample workflow: decompose before changing settings",
      summary: "Illustrative diagnostic sequence, not a customer case or industry benchmark. Follow the metrics from outcome to the smallest affected segment.",
      metrics: [
        { label: "Step 1", value: "Revenue" },
        { label: "Step 2", value: "Impressions" },
        { label: "Step 3", value: "Weighted eCPM" },
        { label: "Step 4", value: "Fill or match" },
        { label: "Step 5", value: "Country, placement, and source" }
      ],
      likelyDriver: "Requires metric decomposition",
      supportingSignals: ["Find the first upstream metric that moved.", "Then isolate the affected GEO, placement, or source."]
    },
    checksTitle: "Checklist",
    checks: [
      "Check impressions and requests before revenue.",
      "Compare match rate, fill rate, and show rate.",
      "Split by country / GEO before trusting blended eCPM.",
      "Split by format, ad unit, and placement.",
      "Check ad source or mediation source contribution.",
      "Compare time of day, holidays, live events, and seasonality.",
      "Add recent releases, SDK changes, floor changes, consent changes, and campaigns to the timeline."
    ],
    diagnosisTitle: "Output format",
    diagnosis:
      "A useful diagnosis should say: revenue changed by X, the most likely driver is Y, the affected segment is Z, and the first check should be A. That is easier to act on than a dashboard screenshot.",
    nextAction: "Start with a before/after CSV and turn it into one diagnosis card.",
    related: ["why-did-my-admob-revenue-drop", "admob-match-rate-dropped", "admob-ecpm-dropped-impressions-stable"]
  }
];

export const seoGuides: SeoGuide[] = [
  ...NEW_GUIDES_2027,
  ...baseSeoGuides.map((guide) => {
    const upgrade = DEEPENING_UPGRADES_BY_SLUG[guide.slug];
    return upgrade ? { ...guide, ...upgrade } : guide;
  })
];

export { ZH_GUIDE_SLUGS };

export function getSeoGuide(slug: string) {
  return seoGuides.find((guide) => guide.slug === slug);
}
