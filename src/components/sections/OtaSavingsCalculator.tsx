"use client";

import { useEffect, useMemo, useState } from "react";
import { AdvancedOtaCalculator } from "./AdvancedOtaCalculator";

/**
 * The headline OTA commission calculator from the approved design.
 *
 * Maths (per the brief, and mirrored in the "How we calculate this" strip):
 *   annual room nights   = rooms x 365 x occupancy
 *   annual room revenue  = room nights x ADR
 *   annual OTA cost      = revenue x commission
 *   monthly              = annual / 12
 *
 * The deeper model (platform mix, regional rates, payout timing, direct-shift
 * scenario) is preserved untouched inside the Advanced options panel below.
 */

const CURRENCIES = {
  ZAR: { code: "ZAR", symbol: "R", locale: "en-ZA" },
  USD: { code: "USD", symbol: "$", locale: "en-US" },
} as const;

type CurrencyCode = keyof typeof CURRENCIES;

function formatMoney(value: number, code: CurrencyCode) {
  const c = CURRENCIES[code];
  return `${c.symbol}${Math.round(value).toLocaleString(c.locale)}`;
}

const steps = [
  {
    n: "1",
    title: "Calculate annual revenue",
    body: "Rooms x ADR x occupancy x 365 days.",
  },
  {
    n: "2",
    title: "Apply commission rate",
    body: "We calculate the amount paid to OTAs at your selected rate.",
  },
  {
    n: "3",
    title: "Show your potential savings",
    body: "This is the commission you could keep by driving more direct bookings.",
  },
  {
    n: "4",
    title: "Compare monthly and annual",
    body: "See the impact on your business, per month and per year.",
  },
];

// A starting rate that is plausible in each currency, so switching currency
// never leaves an absurd default (R2,000 a night is normal, $2,000 is not).
const DEFAULT_ADR: Record<CurrencyCode, string> = { ZAR: "2000", USD: "150" };

export function OtaSavingsCalculator() {
  const [currency, setCurrency] = useState<CurrencyCode>("ZAR");
  const [rooms, setRooms] = useState("10");
  const [adr, setAdr] = useState(DEFAULT_ADR.ZAR);
  const [occupancy, setOccupancy] = useState(60);
  const [commission, setCommission] = useState(18);
  const [advancedOpen, setAdvancedOpen] = useState(false);

  // Default the currency by visitor locale, falling back to ZAR.
  useEffect(() => {
    try {
      const region = new Intl.Locale(navigator.language).region;
      if (region && region !== "ZA") {
        setCurrency("USD");
        setAdr((current) =>
          current === DEFAULT_ADR.ZAR ? DEFAULT_ADR.USD : current,
        );
      }
    } catch {
      /* keep the ZAR default */
    }
  }, []);

  // Switching currency by hand swaps the starting rate too, but only while the
  // visitor is still on a default. Once they type their own rate, it stands.
  function handleCurrencyChange(next: CurrencyCode) {
    setAdr((current) =>
      current === DEFAULT_ADR[currency] ? DEFAULT_ADR[next] : current,
    );
    setCurrency(next);
  }

  const { annual, monthly, roomNights, revenue } = useMemo(() => {
    const roomCount = Math.max(0, parseInt(rooms, 10) || 0);
    const rate = Math.max(0, parseFloat(adr) || 0);
    const nights = roomCount * 365 * (occupancy / 100);
    const rev = nights * rate;
    const cost = rev * (commission / 100);
    return {
      roomNights: nights,
      revenue: rev,
      annual: cost,
      monthly: cost / 12,
    };
  }, [rooms, adr, occupancy, commission]);

  const fieldLabel =
    "mb-2 block text-xs font-semibold uppercase tracking-[0.08em] text-midnight/60";
  const inputBox =
    "w-full rounded border border-midnight/15 bg-warm-white px-3 py-2.5 text-sm font-semibold text-midnight focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold";
  const slider =
    "mt-2 w-full accent-gold";

  return (
    <div className="mx-auto max-w-5xl">
      {/* Inputs */}
      <div className="rounded-t-lg bg-cream p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          <div>
            <label htmlFor="ota-currency" className={fieldLabel}>
              Currency
            </label>
            <select
              id="ota-currency"
              value={currency}
              onChange={(e) =>
                handleCurrencyChange(e.target.value as CurrencyCode)
              }
              className={inputBox}
            >
              <option value="ZAR">ZAR</option>
              <option value="USD">USD</option>
            </select>
          </div>

          <div>
            <label htmlFor="ota-rooms" className={fieldLabel}>
              Number of rooms
            </label>
            <input
              id="ota-rooms"
              type="number"
              min={1}
              inputMode="numeric"
              value={rooms}
              onChange={(e) => setRooms(e.target.value)}
              className={inputBox}
            />
          </div>

          <div>
            <label htmlFor="ota-adr" className={fieldLabel}>
              Average daily rate (ADR)
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-midnight/50">
                {CURRENCIES[currency].symbol}
              </span>
              <input
                id="ota-adr"
                type="number"
                min={0}
                inputMode="decimal"
                value={adr}
                onChange={(e) => setAdr(e.target.value)}
                className={`${inputBox} pl-7`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="ota-occupancy" className={fieldLabel}>
              Average occupancy rate
            </label>
            <p className="text-lg font-bold text-midnight">{occupancy}%</p>
            <input
              id="ota-occupancy"
              type="range"
              min={0}
              max={100}
              value={occupancy}
              onChange={(e) => setOccupancy(Number(e.target.value))}
              className={slider}
            />
            <div className="flex justify-between text-[11px] text-midnight/50">
              <span>0%</span>
              <span>100%</span>
            </div>
          </div>

          <div>
            <label htmlFor="ota-commission" className={fieldLabel}>
              OTA commission rate
            </label>
            <p className="text-lg font-bold text-midnight">{commission}%</p>
            <input
              id="ota-commission"
              type="range"
              min={5}
              max={30}
              value={commission}
              onChange={(e) => setCommission(Number(e.target.value))}
              className={slider}
            />
            <div className="flex justify-between text-[11px] text-midnight/50">
              <span>5%</span>
              <span>30%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="bg-midnight p-8 text-center sm:p-10">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-0">
          <div className="sm:border-r sm:border-soft-white/15">
            <p className="text-sm text-soft-white/70">
              Your potential annual savings
            </p>
            <p className="mt-2 text-4xl font-bold text-gold sm:text-5xl">
              {formatMoney(annual, currency)}
            </p>
          </div>
          <div>
            <p className="text-sm text-soft-white/70">
              Your potential monthly savings
            </p>
            <p className="mt-2 text-4xl font-bold text-gold sm:text-5xl">
              {formatMoney(monthly, currency)}
            </p>
            <p className="mt-1 text-sm text-soft-white/50">per month</p>
          </div>
        </div>
        <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-soft-white/50">
          This is the commission your property would pay on{" "}
          {Math.round(roomNights).toLocaleString()} room nights a year at{" "}
          {formatMoney(revenue, currency)} of room revenue. It is what you could
          keep by winning those guests directly.
        </p>
      </div>

      {/* Advanced options: the full model, preserved */}
      <div className="rounded-b-lg border border-t-0 border-midnight/10 bg-warm-white">
        <button
          type="button"
          onClick={() => setAdvancedOpen(!advancedOpen)}
          aria-expanded={advancedOpen}
          className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
        >
          <span>
            <span className="block text-sm font-semibold text-midnight">
              Advanced options
            </span>
            <span className="mt-0.5 block text-xs text-midnight/60">
              Platform mix, regional commission rates, premium placement, payout
              timing, and a direct-booking shift scenario.
            </span>
          </span>
          <span
            className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold transition-transform duration-200 ${
              advancedOpen ? "rotate-45" : ""
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path d="M10 4a.75.75 0 0 1 .75.75v4.5h4.5a.75.75 0 0 1 0 1.5h-4.5v4.5a.75.75 0 0 1-1.5 0v-4.5h-4.5a.75.75 0 0 1 0-1.5h4.5v-4.5A.75.75 0 0 1 10 4Z" />
            </svg>
          </span>
        </button>
        {advancedOpen && (
          <div className="border-t border-midnight/10">
            <AdvancedOtaCalculator />
          </div>
        )}
      </div>

      {/* How we calculate this */}
      <div className="mt-10 rounded-lg bg-cream p-6 sm:p-8">
        <h2 className="text-xl font-bold text-midnight sm:text-2xl">
          How we calculate this
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="flex gap-3">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-midnight">
                {s.n}
              </span>
              <div>
                <h3 className="text-sm font-semibold text-midnight">
                  {s.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-midnight/60">
                  {s.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
