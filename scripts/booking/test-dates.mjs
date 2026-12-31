// Tests the booking form's date logic. Run: node scripts/booking/test-dates.mjs [--list]
// Uses its own copy of the block, so editing src/config/booking-days.ts does not break it.
import assert from "node:assert/strict";
import { PUBLIC_HOLIDAYS, HOLIDAYS_KNOWN_TO } from "../../src/config/booking-days.ts";
import { bookingDays, checkBooking } from "../../src/lib/booking-days.ts";
import { check } from "./check-dates.mjs";

const cfg = { blocked: [{ from: "2027-01-01", to: "2027-01-08" }], holidays: PUBLIC_HOLIDAYS, knownTo: HOLIDAYS_KNOWN_TO };
const at = (iso) => new Date(iso);
const days = (iso) => bookingDays(at(iso), cfg);
const dates = (iso) => days(iso).map((d) => d.date.slice(5)).join(" ");
const cases = {
  "Thursday 31 December 2026": "2026-12-31T12:00:00+02:00",
  "Friday 8 January 2027": "2027-01-08T12:00:00+02:00",
  "Friday 15 January 2027": "2027-01-15T12:00:00+02:00",
  "Easter: Thursday 18 March 2027": "2027-03-18T12:00:00+02:00",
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
assert.equal(dates(cases["Easter: Thursday 18 March 2027"]), "03-19 03-23 03-24 03-25 03-30 03-31 04-01 04-02 04-05 04-06");
assert.equal(dates(cases["Late December: Monday 13 December 2027"]), "12-14 12-15 12-17 12-20 12-21 12-22 12-23 12-24 12-28 12-29");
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
    assert.ok(d.date > today && wd !== 0 && wd !== 6 && !PUBLIC_HOLIDAYS.includes(d.date) && !(d.date >= "2027-01-01" && d.date <= "2027-01-08"), `${today}: ${d.date}`);
    assert.equal(d.afternoon, wd !== 5);
    checked++;
  }
}

// The server check.
const now = at("2027-03-18T12:00:00+02:00");
const ok = (d, t) => "day" in checkBooking(d, t, now, cfg);
assert.ok(ok("2027-03-19", "morning") && ok("2027-03-23", "afternoon"));
for (const [d, t] of [["2027-03-17", "morning"], ["2027-03-18", "morning"], ["2027-03-20", "morning"], ["2027-03-22", "morning"], ["2027-03-19", "afternoon"], ["2027-03-23", "evening"], ["2027-06-01", "morning"], ["", "morning"], ["Friday 19 March", "morning"]])
  assert.ok(!ok(d, t), `${d} ${t} should be refused`);
assert.ok("error" in checkBooking("2027-01-05", "morning", at("2026-12-31T12:00:00+02:00"), cfg));

// When the list runs out the form offers nothing it cannot be sure of, and the build warns well before.
assert.equal(bookingDays(at("2028-03-20T12:00:00+02:00"), cfg).length, 0);
assert.equal(check(at("2027-06-01T12:00:00Z")).warnings.length, 0);
assert.ok(check(at("2027-12-01T12:00:00Z")).warnings.some((w) => w.includes("holiday list ends")));
assert.deepEqual(check(at("2027-06-01T12:00:00Z")).errors, []);
console.log(`\nall passed, ${checked} offered days checked, machine time zone ${Intl.DateTimeFormat().resolvedOptions().timeZone}`);
