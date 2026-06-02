/** Normalize confidence to a 0–1 decimal (handles both 0–1 and 0–100 inputs). */
export function normalizeConfidence(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const scaled = value > 1 ? value / 100 : value;
  return Math.min(Math.max(scaled, 0), 1);
}

/** Confidence as a 0–100 percentage for display and charts. */
export function confidenceToPercent(value: number): number {
  return normalizeConfidence(value) * 100;
}

/** Formatted percentage label, e.g. "87.2%". */
export function formatConfidencePercent(value: number, decimals = 1): string {
  return `${confidenceToPercent(value).toFixed(decimals)}%`;
}
