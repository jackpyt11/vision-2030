
/**
 * Generates a unique Tracking ID for GIEI scholarship applications.
 * Format: GIEI-2026-XXXXX
 */
export function generateTrackingId(): string {
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  return `GIEI-2026-${randomSuffix}`;
}
