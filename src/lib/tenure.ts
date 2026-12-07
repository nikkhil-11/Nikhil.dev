/**
 * Professional experience is derived, never hardcoded.
 *
 * CAREER_START is the only date to maintain: every "years of experience"
 * string on the site counts forward from it, so the number cannot go stale
 * the way a hand-written "1.5 years" does.
 */
export const CAREER_START = '2025-07-01';

/** Whole months elapsed since `startISO`. A partial month does not count. */
export function monthsSince(startISO: string = CAREER_START, now: Date = new Date()): number {
  const start = new Date(`${startISO}T00:00:00Z`);
  let months =
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - start.getUTCMonth());
  if (now.getUTCDate() < start.getUTCDate()) months -= 1;
  return months > 0 ? months : 0;
}

/** Compact tenure: "5 mos", "1 yr", "1 yr 5 mos", "2 yrs 1 mo". */
export function formatTenure(months: number = monthsSince()): string {
  if (months < 1) return 'Just started';
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [
    years > 0 ? `${years} ${years === 1 ? 'yr' : 'yrs'}` : '',
    rest > 0 ? `${rest} ${rest === 1 ? 'mo' : 'mos'}` : '',
  ];
  return parts.filter(Boolean).join(' ');
}

/** The start month, written out: "Jul 2025". */
export function startedLabel(startISO: string = CAREER_START): string {
  return new Date(`${startISO}T00:00:00Z`).toLocaleDateString('en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
