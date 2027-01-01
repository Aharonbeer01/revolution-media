// Tests the booking form's date logic. Run: node scripts/booking/test-dates.mjs [--list]
// Uses its own copy of the block, so editing src/config/booking-days.ts does not break it.
import assert from "node:assert/strict";
import { PUBLIC_HOLIDAYS, JEWISH_HOLIDAYS, HOLIDAYS_KNOWN_TO } from "../../src/config/booking-days.ts";
import { bookingDays, checkBooking } from "../../src/lib/booking-days.ts";
import { check } from "./check-dates.mjs";

const cfg = { blocked: [{ from: "2027-01-01", to: "2027-01-08" }, ...JEWISH_HOLIDAYS], holidays: PUBLIC_HOLIDAYS, knownTo: HOLIDAYS_KNOWN_TO };
const at = (iso) => new Date(iso);
const days = (iso) => bookingDays(at(iso), cfg);
const dates = (iso) => days(iso).map((d) => d.date.slice(5)).join(" ");
const cases = {
  "Thursday 31 December 2026": "2026-12-31T12:00:00+02:00",
  "Friday 8 January 2027": "2027-01-08T12:00:00+02:00",
  "Friday 15 January 2027": "2027-01-15T12:00:00+02:00",
  "Easter: Thursday 18 March 2027": "2027-03-18T12:00:00+02:00",
  "Pesach: Monday 19 April 2027": "2027-04-19T12:00:00+02:00",
  "Shavuot: Wednesday 9 June 2027": "2027-06-09T12:00:00+02:00",
  "Tishri: Thursday 30 September 2027": "2027-09-30T12:00:00+02:00",
  "Late December: Monday 13 December 2027": "2027-12-13T12:00:00+02:00",
  "Year end: Thursday 30 December 2027": "2027-12-30T12:00:00+02:00",
};
if (process.argv.includes("--list")) for (const [name, iso] of Object.entries(cases)) {
  console.log(`\n${name}`);
  for (const d of days(iso)) console.log(`  ${d.label}: ${d.afternoon ? "morning, afternoon" : "morning only"}`);
}
const jan = "01-11 01-12 01-13 01-14 01-15 01-18 01-19 01-20 01-21 01-22";
assert.equal(dates(cases["Thursday 31 December 2026"]), jan);
assert.equal(dates(cases["Friday 8 January 2027"]), jan);
assert.equal(dates(cases["Friday 15 January 2027"]), "01-18 01-19 01-20 01-21 01-22 01-25 01-26 01-27 01-28 01-29");
assert.equal(dates(cases["Easter: Thursday 18 March 2027"]), "03-19 03-24 03-25 03-30 03-31 04-01 04-02 04-05 04-06 04-07");
assert.equal(dates(cases["Late December: Monday 13 December 2027"]), "12-14 12-15 12-17 12-20 12-21 12-22 12-23 12-24 01-03 01-04");
assert.equal(dates(cases["Pesach: Monday 19 April 2027"]), "04-20 04-30 05-03 05-04 05-05 05-06 05-07 05-10 05-11 05-12");
assert.equal(dates(cases["Shavuot: Wednesday 9 June 2027"]), "06-14 06-15 06-17 06-18 06-21 06-22 06-23 06-24 06-25 06-28");
assert.equal(dates(cases["Tishri: Thursday 30 September 2027"]), "10-04 10-05 10-06 10-07 10-08 10-12 10-13 10-14 10-25 10-26");

// The Jewish dates must match the Hebrew calendar exactly: none missing, none extra.
const hebrew = new Intl.DateTimeFormat("en-u-ca-hebrew", { timeZone: "UTC", day: "numeric", month: "long" });
const hebrewDay = (t) => hebrew.formatToParts(t).reduce((o, p) => ({ ...o, [p.type]: p.value }), {});
const inYear = (t) => {
  const { day, month } = hebrewDay(t);
  const n = Number(day);
  const on = { Tishri: [1, 2, 9, 10, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], Nisan: [14, 15, 16, 17, 18, 19, 20, 21, 22], Sivan: [5, 6, 7], Av: [9], Adar: [14], "Adar II": [14], Elul: [29] }[month];
  // Chanukah: eight days from 25 Kislev, counted because Kislev varies in length.
  const chanukah = [0, 1, 2, 3, 4, 5, 6, 7].some((i) => { const h = hebrewDay(t - i * 864e5); return h.month === "Kislev" && h.day === "25"; });
  return !!on?.includes(n) || chanukah;
};
for (let t = Date.parse("2027-01-02"); t <= Date.parse(HOLIDAYS_KNOWN_TO); t += 864e5) {
  const date = new Date(t).toISOString().slice(0, 10);
  assert.equal(JEWISH_HOLIDAYS.some((b) => date >= b.from && date <= b.to), inYear(t), `${date} Jewish holiday`);
}
assert.equal(days("2026-12-31T12:00:00+02:00")[0].label, "Mon 11 Jan 2027");

// Midnight in Johannesburg decides the day, whatever the time zone of the machine or the visitor.
assert.equal(days("2027-01-17T21:59:00Z")[0].date, "2027-01-18"); // Sunday 23:59 in Johannesburg
assert.equal(days("2027-01-17T22:01:00Z")[0].date, "2027-01-19"); // Monday 00:01, still Sunday in New York
assert.equal(days("2027-01-18T13:30:00Z")[0].date, "2027-01-19"); // already Tuesday in Sydney

// Every day from now to the end of the list: nothing past, weekend, holiday, blocked or on a Friday afternoon.
let checked = 0;
for (let t = Date.parse("2026-12-31T10:00:00Z"); t < Date.parse(HOLIDAYS_KNOWN_TO); t += 864e5) {
  const today = new Date(t).toISOString().slice(0, 10);
  const list = bookingDays(new Date(t), cfg);
  if (Date.parse(HOLIDAYS_KNOWN_TO) - t > 25 * 864e5) assert.equal(list.length, 10, today);
  for (const d of list) {
    const wd = new Date(d.date).getUTCDay();
    assert.ok(d.date > today && wd !== 0 && wd !== 6 && !PUBLIC_HOLIDAYS.includes(d.date) && !cfg.blocked.some((b) => d.date >= b.from && d.date <= b.to), `${today}: ${d.date}`);
    assert.equal(d.afternoon, wd !== 5);
    checked++;
  }
}

// The server check.
const now = at("2027-03-18T12:00:00+02:00");
const ok = (d, t) => "day" in checkBooking(d, t, now, cfg);
assert.ok(ok("2027-03-19", "morning") && ok("2027-03-24", "afternoon"));
for (const [d, t] of [["2027-03-17", "morning"], ["2027-03-18", "morning"], ["2027-03-20", "morning"], ["2027-03-22", "morning"], ["2027-03-23", "morning"], ["2027-03-19", "afternoon"], ["2027-03-24", "evening"], ["2027-06-01", "morning"], ["", "morning"], ["Friday 19 March", "morning"]])
  assert.ok(!ok(d, t), `${d} ${t} should be refused`);
assert.ok("error" in checkBooking("2027-01-05", "morning", at("2026-12-31T12:00:00+02:00"), cfg));

// When the list runs out the form offers nothing it cannot be sure of, and the build warns well before.
assert.equal(bookingDays(at("2028-03-20T12:00:00+02:00"), cfg).length, 0);
assert.equal(check(at("2027-06-01T12:00:00Z")).warnings.length, 0);
assert.ok(check(at("2027-12-01T12:00:00Z")).warnings.some((w) => w.includes("holiday list ends")));
assert.deepEqual(check(at("2027-06-01T12:00:00Z")).errors, []);
console.log(`\nall passed, ${checked} offered days checked, machine time zone ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
