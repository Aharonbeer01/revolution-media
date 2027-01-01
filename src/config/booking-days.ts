/*
 * Days the discovery call form must not offer. Edit this file, then deploy.
 *
 * To block days off, add a line to BLOCKED:
 *   { from: "2027-04-21", to: "2027-04-28", why: "Away" },
 * Dates are year-month-day with two digits for month and day. For a single day,
 * use the same date twice. "why" is a note for us and is never shown to visitors.
 * Weekends and Friday afternoons are always left out, so they need no line here.
 */
export const BLOCKED = [
  { from: "2027-01-01", to: "2027-01-08", why: "Away" },
];

/*
 * Jewish holidays, blocked at the owner's request on 1 January 2027. Same format
 * as BLOCKED. Dates are the daytime dates, from the Hebrew calendar, as kept
 * outside Israel. The day before Pesach, Shavuot, Rosh Hashanah, Yom Kippur and
 * Sukkot is blocked too, because the holiday starts that evening.
 */
export const JEWISH_HOLIDAYS = [
  { from: "2027-03-23", to: "2027-03-23", why: "Purim" },
  { from: "2027-04-21", to: "2027-04-29", why: "Pesach, with the day before and the middle days" },
  { from: "2027-06-10", to: "2027-06-12", why: "Shavuot, with the day before" },
  { from: "2027-08-12", to: "2027-08-12", why: "Tisha B'Av" },
  { from: "2027-10-01", to: "2027-10-03", why: "Rosh Hashanah, with the day before" },
  { from: "2027-10-10", to: "2027-10-11", why: "Yom Kippur, with the day before" },
  { from: "2027-10-15", to: "2027-10-24", why: "Sukkot to Simchat Torah, with the day before and the middle days" },
  { from: "2027-12-25", to: "2028-01-01", why: "Chanukah" },
  { from: "2028-03-12", to: "2028-03-12", why: "Purim" },
];

/*
 * South African public holidays.
 * 2027: https://www.gov.za/about-sa/public-holidays, checked 31 December 2026.
 * When a holiday falls on a Sunday, the Monday after it is one too (Public
 * Holidays Act 36 of 1994). The gov.za list leaves out 27 December 2027, but
 * 26 December 2027 is a Sunday, so the Act makes that Monday a holiday.
 * Once-off holidays, such as an election day, are announced during the year:
 * add them when they are.
 */
export const PUBLIC_HOLIDAYS = [
  "2027-01-01", // New Year's Day
  "2027-03-21", // Human Rights Day
  "2027-03-22", // Human Rights Day, observed
  "2027-03-26", // Good Friday
  "2027-03-29", // Family Day
  "2027-04-27", // Freedom Day
  "2027-05-01", // Workers' Day
  "2027-06-16", // Youth Day
  "2027-08-09", // National Women's Day
  "2027-09-24", // Heritage Day
  "2027-12-16", // Day of Reconciliation
  "2027-12-25", // Christmas Day
  "2027-12-26", // Day of Goodwill
  "2027-12-27", // Day of Goodwill, observed
  "2028-01-01", // New Year's Day, a Saturday, so no extra Monday
];

/*
 * The last day both holiday lists are complete for. The form never offers a later day.
 * gov.za had not published 2028 when this was written. The Act fixes New Year's
 * Day and 21 March, and no holiday falls between them, so the list holds up to
 * 20 March 2028. Move this on when the next year's
 * public and Jewish holidays are added.
 */
export const HOLIDAYS_KNOWN_TO = "2028-03-20";
