import { NextRequest, NextResponse } from "next/server";
import { sendNotificationEmail } from "@/lib/email";
import { rateLimited, TOO_MANY } from "@/lib/rate-limit";

/*
 * Custom package requests from the package builder. Emails the agency inbox;
 * nothing is stored. The rebuilt builder asks for the property and a work
 * email, so only a foundation and the email are required.
 */

const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const list = (v: unknown) => (Array.isArray(v) ? v.map((x) => str(x, 120)).filter(Boolean).slice(0, 30) : []);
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
  if (rateLimited(request, "package-request")) return NextResponse.json(TOO_MANY, { status: 429 });
  try {
    const b = await request.json();
    // A hidden field people never see; bots fill it in.
    if (str(b.company_site)) return NextResponse.json({ success: true });
    const foundations = list(b.foundations);
    const addOns = list(b.addOns);
    const email = str(b.email);
    if (!foundations.length) return NextResponse.json({ error: "Please choose at least one foundation." }, { status: 400 });
    if (!EMAIL.test(email)) return NextResponse.json({ error: "A valid email address is required." }, { status: 400 });
    const or = (v: unknown, max = 200) => str(v, max) || "Not given";

    const sent = await sendNotificationEmail({
      subject: "New Custom Package Request - Revolution Media",
      body: [
        "A new custom package request has been submitted from the package builder.",
        "",
        "Foundation:",
        ...foundations.map((f) => `  - ${f}`),
        "",
        "Add-ons:",
        ...(addOns.length ? addOns.map((a) => `  - ${a}`) : ["  - None selected"]),
        "",
        "Property details:",
        `  Property: ${or(b.propertyName)}`,
        `  Type: ${or(b.propertyType, 60)}`,
        `  Rooms: ${or(b.rooms, 10)}`,
        `  Country: ${or(b.country, 80)}`,
        `  Main goal: ${or(b.goal, 80)}`,
        `  Start: ${or(b.start, 80)}`,
        "",
        ...calcLines(b.calculator),
        "",
        "Contact:",
        `  Email: ${email}`,
        "",
        "They expect a tailored proposal by email within two business days.",
      ].join("\n"),
    });
    // Tell the visitor if the email did not go, so they can write to us instead.
    if (!sent.success) return NextResponse.json({ error: "Could not send right now." }, { status: 502 });
    return NextResponse.json({
      success: true,
      message: "Got it. We'll review your property and come back within two business days with a tailored proposal.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please check your submission and try again." }, { status: 400 });
  }
}
