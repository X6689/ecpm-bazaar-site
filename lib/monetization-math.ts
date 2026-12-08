export type PeriodMetricsInput = {
  requests: number;
  matchedRequests: number;
  impressions: number;
  revenue: number;
};

export type DecompositionDriver = "traffic" | "match_rate" | "show_rate" | "ecpm" | "balanced";

export type FactorContribution = {
  key: "traffic" | "match_rate" | "show_rate" | "ecpm";
  deltaUsd: number;
  pctChange: number;
  shareOfChangePct: number;
  baselineValue: number;
  comparisonValue: number;
};

export type RevenueDropDecomposition = {
  baselineRevenue: number;
  comparisonRevenue: number;
  totalDeltaUsd: number;
  totalDeltaPct: number;
  baselineMatchRatePct: number;
  comparisonMatchRatePct: number;
  baselineShowRatePct: number;
  comparisonShowRatePct: number;
  baselineEcpm: number;
  comparisonEcpm: number;
  factors: FactorContribution[];
  primaryDriver: DecompositionDriver;
  isDrop: boolean;
};

function safeDiv(num: number, den: number): number {
  if (!Number.isFinite(num) || !Number.isFinite(den) || den <= 0) return 0;
  return num / den;
}

function logMean(a: number, b: number): number {
  if (a <= 0 || b <= 0) return 0;
  if (Math.abs(a - b) < 1e-9) return a;
  return (b - a) / Math.log(b / a);
}

/**
 * Exact 4-factor LMDI (Logarithmic Mean Divisia Index) attribution for:
 *   Revenue = Requests * MatchRate * ShowRate * (eCPM / 1000)
 * Sum of the 4 factor contributions equals (R2 - R1) with zero residual error when all factors > 0.
 */
export function decomposeRevenueDrop(
  p1: PeriodMetricsInput,
  p2: PeriodMetricsInput
): RevenueDropDecomposition {
  const r1 = Math.max(0, p1.revenue);
  const r2 = Math.max(0, p2.revenue);
  const totalDeltaUsd = r2 - r1;
  const totalDeltaPct = r1 > 0 ? ((r2 - r1) / r1) * 100 : 0;

  const req1 = Math.max(0, p1.requests);
  const req2 = Math.max(0, p2.requests);
  const match1 = safeDiv(Math.max(0, p1.matchedRequests), req1);
  const match2 = safeDiv(Math.max(0, p2.matchedRequests), req2);
  const show1 = safeDiv(Math.max(0, p1.impressions), Math.max(0, p1.matchedRequests));
  const show2 = safeDiv(Math.max(0, p2.impressions), Math.max(0, p2.matchedRequests));
  const ecpm1 = safeDiv(r1 * 1000, Math.max(0, p1.impressions));
  const ecpm2 = safeDiv(r2 * 1000, Math.max(0, p2.impressions));

  let dTraffic = 0;
  let dMatch = 0;
  let dShow = 0;
  let dEcpm = 0;

  const canUseLmdi =
    r1 > 0 && r2 > 0 && req1 > 0 && req2 > 0 && match1 > 0 && match2 > 0 && show1 > 0 && show2 > 0 && ecpm1 > 0 && ecpm2 > 0;

  if (canUseLmdi) {
    const L = logMean(r1, r2);
    dTraffic = L * Math.log(req2 / req1);
    dMatch = L * Math.log(match2 / match1);
    dShow = L * Math.log(show2 / show1);
    dEcpm = L * Math.log(ecpm2 / ecpm1);
  } else {
    // Sequential fallback when one period has zeros
    const revAfterTraffic = req2 * match1 * show1 * (ecpm1 / 1000);
    const revAfterMatch = req2 * match2 * show1 * (ecpm1 / 1000);
    const revAfterShow = req2 * match2 * show2 * (ecpm1 / 1000);
    dTraffic = revAfterTraffic - r1;
    dMatch = revAfterMatch - revAfterTraffic;
    dShow = revAfterShow - revAfterMatch;
    dEcpm = r2 - revAfterShow;
  }

  const pctDiff = (a: number, b: number) => (a > 0 ? ((b - a) / a) * 100 : 0);
  const absTotal = Math.abs(totalDeltaUsd);
  const share = (delta: number) => (absTotal > 1e-6 ? (Math.abs(delta) / absTotal) * 100 : 0);

  const factors: FactorContribution[] = [
    {
      key: "traffic",
      deltaUsd: dTraffic,
      pctChange: pctDiff(req1, req2),
      shareOfChangePct: share(dTraffic),
      baselineValue: req1,
      comparisonValue: req2
    },
    {
      key: "match_rate",
      deltaUsd: dMatch,
      pctChange: pctDiff(match1, match2),
      shareOfChangePct: share(dMatch),
      baselineValue: match1 * 100,
      comparisonValue: match2 * 100
    },
    {
      key: "show_rate",
      deltaUsd: dShow,
      pctChange: pctDiff(show1, show2),
      shareOfChangePct: share(dShow),
      baselineValue: show1 * 100,
      comparisonValue: show2 * 100
    },
    {
      key: "ecpm",
      deltaUsd: dEcpm,
      pctChange: pctDiff(ecpm1, ecpm2),
      shareOfChangePct: share(dEcpm),
      baselineValue: ecpm1,
      comparisonValue: ecpm2
    }
  ];

  // Primary driver is the factor moving in the same direction as totalDeltaUsd with largest magnitude
  const directional = factors.filter((f) =>
    totalDeltaUsd < 0 ? f.deltaUsd < -0.01 : totalDeltaUsd > 0 ? f.deltaUsd > 0.01 : false
  );
  const ranked = (directional.length > 0 ? directional : factors)
    .slice()
    .sort((a, b) => Math.abs(b.deltaUsd) - Math.abs(a.deltaUsd));

  let primaryDriver: DecompositionDriver = "balanced";
  if (Math.abs(totalDeltaUsd) > 0.01 && ranked.length > 0) {
    primaryDriver = ranked[0].key;
  }

  return {
    baselineRevenue: r1,
    comparisonRevenue: r2,
    totalDeltaUsd,
    totalDeltaPct,
    baselineMatchRatePct: match1 * 100,
    comparisonMatchRatePct: match2 * 100,
    baselineShowRatePct: show1 * 100,
    comparisonShowRatePct: show2 * 100,
    baselineEcpm: ecpm1,
    comparisonEcpm: ecpm2,
    factors,
    primaryDriver,
    isDrop: totalDeltaUsd < 0
  };
}

export type AdRevenueEstimateInput = {
  dau: number;
  impressionsPerDau: number;
  fillRatePct: number;
  ecpm: number;
};

export type AdRevenueEstimate = {
  dailyImpressions: number;
  dailyRevenue: number;
  monthlyRevenue: number;
  yearlyRevenue: number;
  adArpdau: number;
};

export function calculateAdRevenue(input: AdRevenueEstimateInput): AdRevenueEstimate {
  const dau = Math.max(0, input.dau);
  const impPerDau = Math.max(0, input.impressionsPerDau);
  const fill = Math.min(100, Math.max(0, input.fillRatePct)) / 100;
  const ecpm = Math.max(0, input.ecpm);

  const dailyImpressions = dau * impPerDau * fill;
  const dailyRevenue = (dailyImpressions * ecpm) / 1000;
  const adArpdau = dau > 0 ? dailyRevenue / dau : 0;

  return {
    dailyImpressions,
    dailyRevenue,
    monthlyRevenue: dailyRevenue * 30,
    yearlyRevenue: dailyRevenue * 365,
    adArpdau
  };
}

export type ArpdauLtvInput = {
  dau: number;
  adImpressionsPerDau: number;
  fillRatePct: number;
  ecpm: number;
  iapPayerRatePct: number;
  arppu: number;
  avgActiveDays30: number;
  avgActiveDays90: number;
  cpi: number;
};

export type ArpdauLtvResult = {
  adArpdau: number;
  iapArpdau: number;
  totalArpdau: number;
  adSharePct: number;
  dailyRevenue: number;
  monthlyRevenue: number;
  ltv30: number;
  ltv90: number;
  paybackDays: number | null;
  roas90Pct: number;
};

export function calculateArpdauLtv(input: ArpdauLtvInput): ArpdauLtvResult {
  const ad = calculateAdRevenue({
    dau: input.dau,
    impressionsPerDau: input.adImpressionsPerDau,
    fillRatePct: input.fillRatePct,
    ecpm: input.ecpm
  });
  const iapArpdau = (Math.max(0, input.iapPayerRatePct) / 100) * Math.max(0, input.arppu);
  const totalArpdau = ad.adArpdau + iapArpdau;
  const adSharePct = totalArpdau > 0 ? (ad.adArpdau / totalArpdau) * 100 : 0;
  const dailyRevenue = totalArpdau * Math.max(0, input.dau);
  const ltv30 = totalArpdau * Math.max(0, input.avgActiveDays30);
  const ltv90 = totalArpdau * Math.max(0, input.avgActiveDays90);
  const cpi = Math.max(0, input.cpi);
  const paybackDays = totalArpdau > 0 && cpi > 0 ? cpi / totalArpdau : null;
  const roas90Pct = cpi > 0 ? (ltv90 / cpi) * 100 : 0;

  return {
    adArpdau: ad.adArpdau,
    iapArpdau,
    totalArpdau,
    adSharePct,
    dailyRevenue,
    monthlyRevenue: dailyRevenue * 30,
    ltv30,
    ltv90,
    paybackDays,
    roas90Pct
  };
}

export type FloorSimulationInput = {
  dailyRequests: number;
  currentMatchRatePct: number;
  showRatePct: number;
  currentEcpm: number;
  floorEcpmLiftPct: number;
  expectedMatchDropPct: number;
};

export type FloorSimulationResult = {
  currentDailyRevenue: number;
  projectedDailyRevenue: number;
  dailyDeltaUsd: number;
  monthlyDeltaUsd: number;
  deltaPct: number;
  projectedEcpm: number;
  projectedMatchRatePct: number;
  breakEvenMatchRatePct: number;
  maxTolerableMatchDropPct: number;
  verdict: "profitable" | "neutral" | "loss";
};

export function simulateFloorImpact(input: FloorSimulationInput): FloorSimulationResult {
  const req = Math.max(0, input.dailyRequests);
  const curMatch = Math.min(100, Math.max(0.1, input.currentMatchRatePct)) / 100;
  const show = Math.min(100, Math.max(0.1, input.showRatePct)) / 100;
  const curEcpm = Math.max(0, input.currentEcpm);
  const liftFactor = 1 + input.floorEcpmLiftPct / 100;
  const dropFactor = Math.max(0, 1 - input.expectedMatchDropPct / 100);

  const projectedEcpm = Math.max(0, curEcpm * liftFactor);
  const projectedMatch = Math.min(1, curMatch * dropFactor);

  const currentDailyRevenue = (req * curMatch * show * curEcpm) / 1000;
  const projectedDailyRevenue = (req * projectedMatch * show * projectedEcpm) / 1000;
  const dailyDeltaUsd = projectedDailyRevenue - currentDailyRevenue;
  const deltaPct = currentDailyRevenue > 0 ? (dailyDeltaUsd / currentDailyRevenue) * 100 : 0;

  const breakEvenMatch = liftFactor > 0 ? curMatch / liftFactor : curMatch;
  const maxTolerableMatchDropPct = liftFactor > 0 ? (1 - 1 / liftFactor) * 100 : 0;

  let verdict: "profitable" | "neutral" | "loss" = "neutral";
  if (deltaPct > 1.5) verdict = "profitable";
  else if (deltaPct < -1.5) verdict = "loss";

  return {
    currentDailyRevenue,
    projectedDailyRevenue,
    dailyDeltaUsd,
    monthlyDeltaUsd: dailyDeltaUsd * 30,
    deltaPct,
    projectedEcpm,
    projectedMatchRatePct: projectedMatch * 100,
    breakEvenMatchRatePct: breakEvenMatch * 100,
    maxTolerableMatchDropPct,
    verdict
  };
}

export type AppAdsLineIssue = {
  lineNumber: number;
  raw: string;
  severity: "error" | "warning";
  code: string;
  message: string;
};

export type AppAdsValidationResult = {
  totalLines: number;
  validEntries: number;
  commentLines: number;
  variableLines: number;
  duplicateCount: number;
  errorCount: number;
  warningCount: number;
  detectedNetworks: string[];
  issues: AppAdsLineIssue[];
};

const KNOWN_NETWORK_DOMAINS: Record<string, string> = {
  "google.com": "Google AdMob / Ad Manager",
  "applovin.com": "AppLovin MAX",
  "unity3d.com": "Unity Ads",
  "unity.com": "Unity Ads",
  "ironsrc.com": "Unity LevelPlay / ironSource",
  "facebook.com": "Meta Audience Network",
  "vungle.com": "Liftoff / Vungle",
  "mintegral.com": "Mintegral",
  "pangleglobal.com": "Pangle",
  "inmobi.com": "InMobi",
  "chartboost.com": "Chartboost",
  "fyber.com": "DT Exchange (Fyber)",
  "digitalturbine.com": "Digital Turbine",
  "pubmatic.com": "PubMatic",
  "openx.com": "OpenX",
  "indexexchange.com": "Index Exchange",
  "smaato.com": "Smaato"
};

const DOMAIN_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;
const VARIABLE_RE = /^(CONTACT|SUBDOMAIN|OWNERDOMAIN|MANAGERDOMAIN)=/i;

export function validateAppAdsTxt(rawText: string): AppAdsValidationResult {
  const lines = rawText.replace(/\r\n/g, "\n").split("\n");
  const issues: AppAdsLineIssue[] = [];
  const seen = new Set<string>();
  const detectedNetworks = new Set<string>();

  let validEntries = 0;
  let commentLines = 0;
  let variableLines = 0;
  let duplicateCount = 0;

  lines.forEach((rawLine, idx) => {
    const lineNumber = idx + 1;
    const stripped = rawLine.split("#")[0].trim();

    if (!stripped) {
      if (rawLine.trim().startsWith("#")) commentLines += 1;
      return;
    }

    if (VARIABLE_RE.test(stripped)) {
      variableLines += 1;
      return;
    }

    const parts = stripped.split(",").map((part) => part.trim());

    if (parts.length < 3 || parts.length > 4) {
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "error",
        code: "INVALID_FIELD_COUNT",
        message: `Expected 3 or 4 comma-separated fields (domain, publisher_id, relationship[, tag_id]); found ${parts.length}.`
      });
      return;
    }

    const [domain, pubId, relationship, tagId] = parts;
    let hasError = false;

    if (!DOMAIN_RE.test(domain)) {
      hasError = true;
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "error",
        code: "INVALID_DOMAIN",
        message: `Invalid ad system domain "${domain}". Remove http://, https://, or trailing slashes.`
      });
    }

    if (!pubId || /\s/.test(pubId)) {
      hasError = true;
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "error",
        code: "INVALID_PUBLISHER_ID",
        message: `Publisher ID "${pubId}" is empty or contains whitespace.`
      });
    }

    const relUpper = relationship.toUpperCase();
    if (relUpper !== "DIRECT" && relUpper !== "RESELLER") {
      hasError = true;
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "error",
        code: "INVALID_RELATIONSHIP",
        message: `Relationship must be DIRECT or RESELLER (found "${relationship}").`
      });
    } else if (relationship !== relUpper) {
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "warning",
        code: "LOWERCASE_RELATIONSHIP",
        message: `Use uppercase "${relUpper}" for strict IAB compliance.`
      });
    }

    if (tagId && !/^[a-z0-9]+$/i.test(tagId)) {
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "warning",
        code: "INVALID_TAG_ID",
        message: `Certification Authority ID "${tagId}" should be alphanumeric (e.g., f08c47fec0942fa0 for Google).`
      });
    }

    const domainLower = domain.toLowerCase();
    if (domainLower === "google.com" && (!tagId || tagId.toLowerCase() !== "f08c47fec0942fa0")) {
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "warning",
        code: "GOOGLE_TAG_ID_MISMATCH",
        message: `Google AdMob lines should include TAG ID "f08c47fec0942fa0".`
      });
    }

    const canonicalKey = `${domainLower}|${pubId}|${relUpper}|${(tagId ?? "").toLowerCase()}`;
    if (seen.has(canonicalKey)) {
      duplicateCount += 1;
      issues.push({
        lineNumber,
        raw: rawLine,
        severity: "warning",
        code: "DUPLICATE_ENTRY",
        message: `Duplicate app-ads.txt entry for ${domainLower} (${pubId}).`
      });
    } else {
      seen.add(canonicalKey);
    }

    if (!hasError) {
      validEntries += 1;
      const known = KNOWN_NETWORK_DOMAINS[domainLower];
      if (known) detectedNetworks.add(known);
    }
  });

  return {
    totalLines: lines.length,
    validEntries,
    commentLines,
    variableLines,
    duplicateCount,
    errorCount: issues.filter((i) => i.severity === "error").length,
    warningCount: issues.filter((i) => i.severity === "warning").length,
    detectedNetworks: Array.from(detectedNetworks),
    issues
  };
}
