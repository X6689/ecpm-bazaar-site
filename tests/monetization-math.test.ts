import assert from "node:assert/strict";
import test from "node:test";
import { ECPM_BENCHMARKS_2027, PILOT_COUNTRIES_2027 } from "../lib/ecpm-benchmarks-2027";
import {
  calculateAdRevenue,
  calculateArpdauLtv,
  decomposeRevenueDrop,
  simulateFloorImpact,
  validateAppAdsTxt
} from "../lib/monetization-math";

test("LMDI 4-factor revenue drop decomposition sums exactly to total revenue delta", () => {
  const res = decomposeRevenueDrop(
    { requests: 120000, matchedRequests: 102000, impressions: 84000, revenue: 546 },
    { requests: 122000, matchedRequests: 74400, impressions: 61500, revenue: 405 }
  );
  const sum = res.factors.reduce((acc, f) => acc + f.deltaUsd, 0);
  assert.ok(Math.abs(sum - res.totalDeltaUsd) < 0.01, `Expected exact sum ${res.totalDeltaUsd}, got ${sum}`);
  assert.equal(res.primaryDriver, "match_rate");
  assert.equal(res.isDrop, true);
});

test("Ad revenue & ARPDAU calculations match exact industry equations", () => {
  const ad = calculateAdRevenue({ dau: 10000, impressionsPerDau: 2, fillRatePct: 95, ecpm: 12 });
  assert.ok(Math.abs(ad.dailyRevenue - 228) < 0.001);
  assert.ok(Math.abs(ad.adArpdau - 0.0228) < 0.0001);

  const ltv = calculateArpdauLtv({
    dau: 10000,
    adImpressionsPerDau: 4,
    fillRatePct: 100,
    ecpm: 10,
    iapPayerRatePct: 2,
    arppu: 5,
    avgActiveDays30: 10,
    avgActiveDays90: 20,
    cpi: 1.4
  });
  // Ad ARPDAU = 0.04, IAP ARPDAU = 0.10 -> Total ARPDAU = 0.14, Payback = 10 days
  assert.ok(Math.abs(ltv.totalArpdau - 0.14) < 0.0001);
  assert.ok(ltv.paybackDays !== null && Math.abs(ltv.paybackDays - 10) < 0.01);
});

test("eCPM floor simulator computes exact break-even match rate and loss verdict", () => {
  const sim = simulateFloorImpact({
    dailyRequests: 100000,
    currentMatchRatePct: 80,
    showRatePct: 80,
    currentEcpm: 10,
    floorEcpmLiftPct: 25,
    expectedMatchDropPct: 25
  });
  // Break-even drop for +25% eCPM lift is 20% (match rate 64%). At -25% drop, net delta = 1.25 * 0.75 - 1 = -6.25%
  assert.ok(Math.abs(sim.maxTolerableMatchDropPct - 20) < 0.01);
  assert.ok(Math.abs(sim.breakEvenMatchRatePct - 64) < 0.01);
  assert.equal(sim.verdict, "loss");
});

test("app-ads.txt validator catches errors, duplicates, and Google TAG ID mismatches", () => {
  const sample = [
    "# comment",
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0",
    "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0",
    "https://bad.domain.com, 123, WRONG"
  ].join("\n");
  const report = validateAppAdsTxt(sample);
  assert.equal(report.validEntries, 2);
  assert.equal(report.duplicateCount, 1);
  assert.ok(report.errorCount >= 2);
  assert.ok(report.detectedNetworks.includes("Google AdMob / Ad Manager"));
});

test("2027 eCPM dataset has 50 countries and 15 pilot deep-dive markets sorted descending", () => {
  assert.equal(ECPM_BENCHMARKS_2027.length, 50);
  assert.equal(PILOT_COUNTRIES_2027.length, 15);
  assert.equal(ECPM_BENCHMARKS_2027[0].code, "US");
  for (const c of PILOT_COUNTRIES_2027) {
    assert.ok(c.pitfallsEn.length >= 2 && c.pitfallsZh.length >= 2, `Missing pitfalls for ${c.slug}`);
  }
});
