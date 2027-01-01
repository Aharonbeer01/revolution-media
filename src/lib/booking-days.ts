import { BLOCKED, HOLIDAYS_KNOWN_TO, JEWISH_HOLIDAYS, PUBLIC_HOLIDAYS } from "../config/booking-days.ts";

/*
 * The days the discovery call form offers. Worked out on the server when a
 * visitor opens the page, from today's date in Johannesburg, so a visitor's own
 * clock or time zone never matters. The same list checks each request.
 */

export type BookingConfig = {
  blocked: { from: string; to: string }[];
  holidays: string[];
  knownTo: string;
};
export type BookingDay = { date: string; label: string; long: string; afternoon: boolean };

const CONFIG: BookingConfig = { blocked: [...BLOCKED, ...JEWISH_HOLIDAYS], holidays: PUBLIC_HOLIDAYS, knownTo: HOLIDAYS_KNOWN_TO };
const HOW_MANY = 10;

/** Today in Johannesburg, as 2027-01-11. */
export const johannesburgToday = (now: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);

const format = (d: Date, weekday: "short" | "long", month: "short" | "long") =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday, day: "numeric", month, year: "numeric" }).format(d).replace(",", "");

/** The next ten working days, starting tomorrow at the earliest. */
export function bookingDays(now = new Date(), config = CONFIG): BookingDay[] {
  const days: BookingDay[] = [];
  const d = new Date(`${johannesburgToday(now)}T00:00:00Z`);
  while (days.length < HOW_MANY) {
    d.setUTCDate(d.getUTCDate() + 1);
    const date = d.toISOString().slice(0, 10);
    if (date > config.knownTo) break;
    const weekday = d.getUTCDay();
    if (weekday === 0 || weekday === 6) continue;
    if (config.holidays.includes(date)) continue;
    if (config.blocked.some((b) => date >= b.from && date <= b.to)) continue;
    // No Friday afternoons: we are offline from Friday evening.
    days.push({ date, label: format(d, "short", "short"), long: format(d, "long", "long"), afternoon: weekday !== 5 });
  }
  return days;
}

/** The day a request asks for, or why it cannot be booked. */
export function checkBooking(date: string, time: string, now = new Date(), config = CONFIG): { day: BookingDay } | { error: string } {
  const day = bookingDays(now, config).find((x) => x.date === date);
  if (!day) return { error: "That day is no longer available. Please choose another one." };
  if (time !== "morning" && time !== "afternoon") return { error: "Please choose morning or afternoon." };
  if (time === "afternoon" && !day.afternoon) return { error: "Fridays are mornings only. Please choose a morning or another day." };
  return { day };
}
