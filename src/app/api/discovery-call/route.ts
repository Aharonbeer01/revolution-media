import { NextRequest, NextResponse } from "next/server";
import { sendNotificationEmail } from "@/lib/email";

/*
 * Discovery call requests from the booking card on every rebuilt page.
 * Emails the agency inbox; nothing is stored. The calculator figures are never
 * part of the request, only what the visitor chose in the card itself.
 */

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: NextRequest) {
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
