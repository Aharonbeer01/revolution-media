import { NextRequest, NextResponse } from "next/server";
import { BOOKING_EMAILS, sendNotificationEmail } from "@/lib/email";
import { rateLimited, TOO_MANY } from "@/lib/rate-limit";
import { bookingDays, checkBooking } from "@/lib/booking-days";

/*
 * Discovery call requests from the booking card on every rebuilt page.
 * Emails the owner and the agency inbox; nothing is stored. The request includes what the
 * visitor chose in the card, the problems they ticked and, when the page has a
 * calculator, the figures they worked out.
 */

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** The calculator figures the visitor saw, when the page had a calculator. */
function calcLines(c: unknown): string[] {
  if (!c || typeof c !== "object") return ["Calculator: not used on this page"];
  const o = c as Record<string, unknown>;
  const s = (k: string) => (typeof o[k] === "string" ? (o[k] as string).trim().slice(0, 120) : "");
  return [
    `Calculator (${s("from") || "unknown"}):`,
    `  OTA commission: ${s("commission") || "not given"}`,
    `  Rooms: ${s("rooms") || "-"}, nightly rate: ${s("rate") || "-"}, occupancy: ${s("occupancy") || "-"}, OTA share: ${s("otaShare") || "-"}`,
    ...(s("platforms") ? [`  Platforms: ${s("platforms")}`] : []),
  ];
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
  if (rateLimited(request, "discovery-call")) return NextResponse.json(TOO_MANY, { status: 429 });
  try {
    const b = await request.json();
    // A hidden field people never see; bots fill it in.
    if (str(b.company_site)) return NextResponse.json({ success: true });
    const name = str(b.name, 120);
    const email = str(b.email, 200);
    if (!name) return NextResponse.json({ error: "Name is required." }, { status: 400 });
    if (!EMAIL.test(email)) return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    const time = str(b.time, 20);
    const booking = checkBooking(str(b.date, 10), time);
    // A page left open can hold old days, so send the current ones back with the reason.
    if ("error" in booking) return NextResponse.json({ error: booking.error, days: bookingDays() }, { status: 409 });
    const when = `${booking.day.long}, ${time} (Johannesburg time)`;
    const timezone = str(b.timezone, 60);
    const note = str(b.note, 600);
    const problems = Array.isArray(b.problems) ? b.problems.map((p: unknown) => str(p, 120)).filter(Boolean).slice(0, 6) : [];

    const sent = await sendNotificationEmail({
      to: BOOKING_EMAILS,
      subject: `Discovery call request: ${when} - Revolution Media`,
      body: [
        "A discovery call has been requested on the website.",
        "",
        `Requested: ${when}`,
        ...(timezone && timezone !== "Africa/Johannesburg" ? [`The visitor's device is set to: ${timezone}`] : []),
        `Name: ${name}`,
        `Email: ${email}`,
        `Property: ${str(b.propertyName) || "Not given"}`,
        `Property type: ${str(b.propertyType, 60) || "Not given"}`,
        "",
        ...(note ? ["What they would like to cover:", note, ""] : []),
        "Problems they ticked:",
        ...(problems.length ? problems.map((p: string) => `  - ${p}`) : ["  - None"]),
        "",
        ...calcLines(b.calculator),
        "",
        `Sent from: ${str(b.page, 200) || "/"}`,
        "",
        "Reply to the visitor to confirm the time.",
      ].join("\n"),
    });
    // Tell the visitor if the email did not go, so they can message us instead.
    // Without a mail key nothing is sent; that only counts as sent in local development.
    if (!sent.success || ("preview" in sent && process.env.NODE_ENV === "production")) return NextResponse.json({ error: "Could not send right now." }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please check your submission and try again." }, { status: 400 });
  }
}
