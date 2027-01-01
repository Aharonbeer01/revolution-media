// Checks src/config/booking-days.ts. Runs before every build (see "prebuild" in package.json).
// A mistyped date stops the build; a holiday list that is running out only warns.
const load = (f) => import(f).catch((e) => {
  // Older Node versions cannot read .ts files. That should not stop a build.
  if (e.code !== "ERR_UNKNOWN_FILE_EXTENSION") throw e;
  console.warn("WARNING: booking days not checked, this needs Node 22.18 or later");
  process.exit(0);
});
const { BLOCKED, HOLIDAYS_KNOWN_TO, JEWISH_HOLIDAYS, PUBLIC_HOLIDAYS } = await load("../../src/config/booking-days.ts");
const { bookingDays, johannesburgToday } = await load("../../src/lib/booking-days.ts");

const real = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !Number.isNaN(Date.parse(d)) && new Date(d).toISOString().slice(0, 10) === d;
export function check(now = new Date()) {
  const blocks = [...BLOCKED, ...JEWISH_HOLIDAYS];
  const errors = [];
  const warnings = [];
  for (const d of [...PUBLIC_HOLIDAYS, HOLIDAYS_KNOWN_TO, ...blocks.flatMap((b) => [b.from, b.to])])
    if (!real(d)) errors.push(`"${d}" is not a real date written as year-month-day`);
  for (const b of blocks) if (b.from > b.to) errors.push(`the block from ${b.from} ends before it starts (${b.to})`);
  for (const d of PUBLIC_HOLIDAYS) {
    const next = new Date(Date.parse(d) + 864e5).toISOString().slice(0, 10);
    if (real(d) && new Date(d).getUTCDay() === 0 && !PUBLIC_HOLIDAYS.includes(next)) errors.push(`${d} is a Sunday, so ${next} should be listed too`);
  }
  const left = Math.round((Date.parse(HOLIDAYS_KNOWN_TO) - Date.parse(johannesburgToday(now))) / 864e5);
  if (left < 120) warnings.push(`the public holiday list ends on ${HOLIDAYS_KNOWN_TO}, ${left} days away: add the next year's public and Jewish holidays in src/config/booking-days.ts`);
  if (!errors.length && bookingDays(now).length < 10) warnings.push(`the form can only offer ${bookingDays(now).length} days`);
  return { errors, warnings };
}
if (process.argv[1]?.endsWith("check-dates.mjs")) {
  const { errors, warnings } = check();
  warnings.forEach((w) => console.warn(`WARNING: ${w}`));
  errors.forEach((e) => console.error(`ERROR: ${e}`));
  if (!errors.length && !warnings.length) console.log("booking days: config is fine");
  process.exit(errors.length ? 1 : 0);
}
