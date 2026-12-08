/**
 * Format a date for display in UK style, e.g. "8 December 2026".
 * Fixed to UTC so server and browser renders always agree on the day.
 */
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
