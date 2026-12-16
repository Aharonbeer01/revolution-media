import { NextRequest, NextResponse } from "next/server";
import { sendNotificationEmail } from "@/lib/email";
import { rateLimited, TOO_MANY } from "@/lib/rate-limit";

/*
 * Discovery call requests from the booking card on every rebuilt page.
 * Emails the agency inbox; nothing is stored. The request includes what the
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
    const day = str(b.day, 60);
    const time = str(b.time, 20);
    if (!day || !["morning", "afternoon"].includes(time)) {
      return NextResponse.json({ error: "Please choose a day and time." }, { status: 400 });
    }
    if (/^Fri/i.test(day) && time === "afternoon") {
      return NextResponse.json({ error: "Friday afternoons are not available. Please choose a morning or another day." }, { status: 400 });
    }
    const problems = Array.isArray(b.problems) ? b.problems.map((p: unknown) => str(p, 120)).filter(Boolean).slice(0, 6) : [];

    const sent = await sendNotificationEmail({
      subject: `Discovery call request: ${day}, ${time} - Revolution Media`,
      body: [
        "A discovery call has been requested on the website.",
        "",
        `Requested: ${day}, ${time}${str(b.timezone, 60) ? ` (visitor time zone: ${str(b.timezone, 60)})` : ""}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Property: ${str(b.propertyName) || "Not given"}`,
        `Property type: ${str(b.propertyType, 60) || "Not given"}`,
        "",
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
    // Tell the visitor if the email did not go, so they can write to us instead.
    if (!sent.success) return NextResponse.json({ error: "Could not send right now." }, { status: 502 });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please check your submission and try again." }, { status: 400 });
  }
}
