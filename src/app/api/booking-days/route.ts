import { NextResponse } from "next/server";
import { bookingDays } from "@/lib/booking-days";

/* The days the discovery call form can offer right now. Never cached. */
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({ days: bookingDays() }, { headers: { "Cache-Control": "no-store" } });
}
