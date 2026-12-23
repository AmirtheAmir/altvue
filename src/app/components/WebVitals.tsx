"use client";

import { useReportWebVitals } from "next/web-vitals";

type ReportWebVitalsCallback = Parameters<typeof useReportWebVitals>[0];

// Core Web Vitals plus the two loading metrics, in the order they usually fire.
const TRACKED_METRICS = new Set(["TTFB", "FCP", "LCP", "CLS", "INP"]);

// Defined outside the component so the callback keeps a stable identity and
// each metric is reported only once.
const handleWebVitals: ReportWebVitalsCallback = (metric) => {
  if (!TRACKED_METRICS.has(metric.name)) {
    return;
  }

  // CLS is a unitless score; the others are milliseconds.
  const value =
    metric.name === "CLS"
      ? metric.value.toFixed(3)
      : `${Math.round(metric.value)} ms`;

  console.info(`[Web Vitals] ${metric.name}: ${value} (${metric.rating})`, {
    id: metric.id,
    navigationType: metric.navigationType,
  });
};

export default function WebVitals() {
  useReportWebVitals(handleWebVitals);

  return null;
}
