import { config } from "dotenv";
config({ path: ".env.local", quiet: true });
import { mkdirSync, writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import {
  fail, text, startsWith, exactly, replaceIn, appendAfter, setText, setLinked,
  editAroundLink, nextBlock, table, setCell, dump,
} from "./lib/portable-text-edit.mjs";

// Blog refresh, Batch 2 (9 Dec 2026): facts-only fixes from the audit of the
// 15 posts Batch 1 did not cover. 14 posts change; direct-booking-strategy-
// lodges-boutique-hotels was checked and needs nothing.
//
//   node scripts/refresh-blog-batch-2.mjs draft <outDir>   build drafts from the
//       PUBLISHED versions (invisible on the live site) + before/after dumps.
//   node scripts/refresh-blog-batch-2.mjs publish          publish the drafts.
//   ONLY=slug1,slug2 limits either mode to those posts. REBUILD=1 lets "draft"
//   replace drafts this script made earlier.

const UPDATED_AT = "2026-12-09";
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "xoemestg",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const GSC_FOUR = "Instagram, TikTok, YouTube and X";

const POSTS = {
  // ROI
  "measure-hotel-marketing-roi"(d) {
    const b = d.body;
    replaceIn(find1(b, "check first-click reports quarterly"),
      "check first-click reports quarterly to see which channels start journeys (social and content usually earn more credit here),",
      "check the attribution paths report quarterly to see which channels start journeys, since GA4 no longer offers a first-click model (social and content usually show up early in those paths),");
    replaceIn(find1(b, "That changed this month:"),
      "That changed this month: Google Search Console's new platform properties let you connect your Instagram and TikTok accounts and see which Google searches surface your social content, with real impression and click data.",
      `That changed in July 2026: Google Search Console's platform properties now let you connect your ${GSC_FOUR} accounts and see which Google searches surface your social content, with real impression and click data across Search, Discover and Google News.`);
    const ga = find1(b, "Analytics with real conversion events.");
    replaceIn(ga, "Analytics with real conversion events.", "Analytics with real key events.");
    replaceIn(ga, "a purchase or booking event firing on your booking engine's confirmation page, carrying the booking value.",
      "a purchase or booking event, marked as a key event, firing on your booking engine's confirmation page and carrying the booking value.");
    replaceIn(find1(b, "The Google Ads tag and Meta pixel (or Conversions API)"),
      "The Google Ads tag and Meta pixel (or Conversions API) receiving those same booking events,",
      "The Google Ads tag, plus the Meta Pixel and Conversions API working together (with deduplication switched on), receiving those same booking events,");
    replaceIn(find1(b, "Meta: cost per booking on conversion campaigns;"),
      "Meta: cost per booking on conversion campaigns;", "Meta: cost per booking on Sales campaigns;");
  },

  // Audit
  "hotel-digital-marketing-audit"(d) {
    const b = d.body;
    replaceIn(find1(b, "Bing and the AI assistants it feeds"),
      "Bing and the AI assistants it feeds, Apple Maps for the iPhone travellers,",
      "Bing, the index behind Copilot, DuckDuckGo and Yahoo, ChatGPT search, which runs on OpenAI's own crawler and index plus outside providers, Apple Maps for the iPhone travellers,");
    editAroundLink(find1(b, "with the profile feeding Hotel Ads"), "/blog/google-ads-for-hotels-guide-2026", {
      before: ["with the profile feeding ", "with the profile matched to your Hotel Center feed for "],
      linkText: "Google's hotel ads",
      after: [".", ", which are moving from standalone Hotel campaigns into Search campaigns for Travel from Q4 2026."],
    });
  },

  // OTA dependency
  "ota-dependency-risks-south-african-lodges"(d) {
    const b = d.body;
    const h = exactly(b, "3. Rate Parity Squeezes Your Margins");
    setText(h, "3. Commission Still Squeezes Your Margins");
    const p = nextBlock(b, h);
    if (!text(p).startsWith("Most OTA agreements include rate parity clauses") || !text(p).endsWith("a direct channel worth booking on."))
      fail("rate parity paragraph shape changed");
    setText(p, "Rate parity has shifted in your favour in South Africa. Since a 2024 settlement with the Competition Commission, Booking.com no longer includes wide or narrow parity clauses in its contracts with South African properties, so you are free to offer a lower rate on your own website. Other platforms, and contracts in other markets, may still include parity terms, so check every agreement before you price. Either way, the platform still takes up to a quarter of the booking value, and the freedom to undercut it is worth little unless you have a direct channel worth booking on.");
    replaceIn(find1(b, "best-value guarantees that respect parity rules"),
      "Give guests a reason to book direct: perks, flexible policies, and best-value guarantees that respect parity rules.",
      "Give guests a reason to book direct: perks, flexible policies, a best-rate guarantee and, where your contracts allow it, a lower direct rate.");
    appendAfter(find1(b, "and strict rules about direct communication."), "and strict rules about direct communication.",
      " Since September 2026, Booking.com has also stopped passing guest phone numbers to property management systems and channel managers, so even the contact details that reach your own software are shrinking.");
  },

  // OTA commissions
  "how-to-reduce-ota-commissions"(d) {
    const b = d.body;
    replaceIn(find1(b, "Rate parity clauses may limit undercutting OTA prices"),
      "Rate parity clauses may limit undercutting OTA prices, but they do not stop you offering better value.",
      "Depending on your market and platform, rate parity clauses may limit undercutting OTA prices, although Booking.com no longer applies them to properties in South Africa or the European Economic Area. Either way, nothing stops you offering better value.");
    const q = exactly(b, "Can I offer lower prices on my own website than on OTAs?");
    setText(nextBlock(b, q), "It depends on your market and your contracts. Booking.com removed both wide and narrow parity clauses for South African properties under a 2024 settlement with the Competition Commission, and the EU's Digital Markets Act bans its parity requirements across the European Economic Area, so properties in those markets can price lower on their own websites. Other platforms and other markets may still restrict it, so check each contract. Where parity still applies, the compliant approach is to match the headline rate and win on added value: perks, flexibility, and packages that OTAs cannot list.");
    replaceIn(find1(b, "A complete Google Business Profile with live availability"),
      "A complete Google Business Profile with live availability, active social channels, and listings on niche directories all generate commission-free demand.",
      "A complete Google Business Profile showing live rates through Google's free booking links, active social channels, and listings on niche directories all generate commission-free demand. Since July 2025, those rates must come from your booking engine or another connected partner rather than being entered by hand.");
  },

  // Social strategy
  "social-media-strategy-hotels-beyond-likes"(d) {
    const b = d.body;
    setCell(table(b, (t) => t.headers[0] === "Platform", "platforms"), "Instagram", 2,
      "Broad, skews 28 to 55, international leisure", "Broad, largest group 25 to 34, international leisure");
    replaceIn(find1(b, "always-on Sales campaigns to warm audiences first"),
      "always-on Sales campaigns to warm audiences first,",
      "always-on Sales campaigns seeded with warm audiences first (Advantage+ is now the default for Sales campaigns and treats your audiences as signals rather than hard limits, so check the delivery breakdown to confirm the spend is reaching past guests and site visitors),");
    const plan = table(b, (t) => t.rows.some((r) => r.cells[0] === "Days 31 to 60"), "90-day plan");
    setCell(plan, "Days 31 to 60", 2,
      "Consistent posting begins, community management daily, first Sales campaign live to warm audiences, baseline numbers recorded",
      "Consistent posting begins, community management daily, first Sales campaign live, seeded with warm audiences, baseline numbers recorded");
    replaceIn(find1(b, "which now show exactly how your Instagram and TikTok content surfaces in Google Search."),
      "which now show exactly how your Instagram and TikTok content surfaces in Google Search.",
      `which since July 2026 show how your ${GSC_FOUR} content performs in Google Search (Facebook and LinkedIn are not supported).`);
  },

  // TikTok vs Instagram
  "tiktok-marketing-hotels-vs-instagram"(d) {
    const b = d.body;
    appendAfter(find1(b, "the viewer saves the video for a trip they have not planned yet."), "the viewer saves the video for a trip they have not planned yet.",
      " In the United States, TikTok GO (launched in May 2026) now lets viewers book hotels without leaving the app, but every booking runs through partners such as Booking.com and Expedia, so it shortens the path to an OTA booking, not to a direct one.");
    setCell(table(b, (t) => t.rows.some((r) => r.cells[0] === "Conversion tools"), "budget"), "Conversion tools", 1,
      "Longer path from view to booking", "Longer path from view to booking; in-app booking in the US runs through OTA partners only");
    replaceIn(find1(b, "Google Search Console now lets you connect your Instagram and TikTok accounts as platform properties"),
      "Google Search Console now lets you connect your Instagram and TikTok accounts as platform properties",
      `Google Search Console now lets you connect your ${GSC_FOUR} accounts as platform properties (Facebook is not supported)`);
  },

  // Content creation
  "hotel-content-creation-drives-bookings"(d) {
    const b = d.body;
    appendAfter(find1(b, "make reposting their content a weekly ritual."), "make reposting their content a weekly ritual.",
      " Keep straight reposts a small share of what you publish, though: since April 2026 Instagram stops recommending accounts to non-followers when most of their posts are content they did not create, so work guest footage into your own edits wherever you can.");
    replaceIn(find1(b, "Google Search Console's new platform properties now show"),
      "And Google Search Console's new platform properties now show which searches surface your Instagram and TikTok content on Google itself",
      `And Google Search Console's platform properties, launched in July 2026, show which searches surface your ${GSC_FOUR} content on Google itself`);
  },

  // Phone filming kit
  "phone-filming-kit-hotels-gear-by-budget"(d) {
    const b = d.body;
    appendAfter(find1(b, "it is what our own shot guides are calibrated to."), "it is what our own shot guides are calibrated to.",
      " If you are buying in the United States, DJI has not sold its newest gimbals, including the Osmo Mobile 8 and 8P, through its own US store since new FCC restrictions in December 2025, so check third-party sellers or consider capable alternatives from Insta360 and Hohem.");
    const mic = find1(b, "A wireless microphone ($90 to $190).");
    // The label is a separate bold span, so edit it and the sentence separately.
    replaceIn(mic, "A wireless microphone ($90 to $190).", "A wireless microphone ($80 to $190).");
    replaceIn(mic, " The DJI Mic Mini or an equivalent clip-on transforms every spoken piece",
      " The DJI Mic Mini or an equivalent clip-on such as the Hollyland Lark M2S transforms every spoken piece");
    appendAfter(mic, "the owner's welcome.",
      " In the United States the original Mic Mini is the only version on sale, at around $80 for a two-transmitter kit, as the newer Mic Mini 2 and 2S have not launched there.");
    replaceIn(find1(b, "A dual-transmitter wireless mic system ($250 to $350)"), "($250 to $350)", "($200 to $350)");
    setText(find1(b, "Skip HDR formats like Dolby Vision, which fight most editing apps"),
      "Switch off HDR (Dolby Vision on iPhone) unless your whole workflow handles it; Instagram on iPhone now plays it back correctly, but many editing apps, Android viewers and other platforms can still shift colour and brightness");
  },

  // Email marketing
  "email-marketing-hotels-loyalty-repeat-bookings"(d) {
    const b = d.body;
    const t = table(b, (x) => x.headers[0] === "Platform" && x.headers[1] === "Entry pricing", "platforms");
    const ML = "[MailerLite](https://www.mailerlite.com)", BR = "[Brevo](https://www.brevo.com)";
    setCell(t, ML, 1, "Free up to 1,000 subscribers; paid from around $10/month", "Free up to 250 subscribers; paid Comfort plan from around $12/month");
    setCell(t, ML, 3, "The easiest and cheapest serious option, with the most generous free plan", "Easy to use and affordable, and the free plan still includes a few basic automations");
    setCell(t, ML, 4, "Lighter automation depth and fewer integrations than the others", "Lighter automation depth and fewer integrations than the others, and the free plan has shrunk twice since 2025");
    setCell(t, BR, 2, "Priced per email sent with unlimited contacts, plus SMS and WhatsApp campaigns in the same tool",
      "Priced mainly by monthly email volume, with a free plan that stores up to 100,000 contacts and sends 300 emails a day, plus SMS and, on the Professional plan, WhatsApp campaigns");
    setCell(t, BR, 3, "The economical choice for large databases emailed occasionally; WhatsApp campaigns fit a chat-first funnel",
      "Economical for occasional senders, and the free plan suits a large guest database emailed a few times a year");
    setCell(t, BR, 4, "Interface and templates are less polished, and heavy senders need to watch volume pricing",
      "Paid plans now cap contacts by tier, WhatsApp campaigns sit on the much pricier Professional plan, and the templates are less polished");
    setCell(t, BR, 5, "Properties with big guest databases, seasonal sending rhythms, or a WhatsApp-led enquiry flow",
      "Properties with big guest databases and seasonal sending rhythms");
    appendAfter(find1(b, "rather than months of silence broken by a blast."), "rather than months of silence broken by a blast.",
      " Once you send around 5,000 emails a day, Gmail, Yahoo and Microsoft's Outlook.com also require SPF, DKIM and DMARC authentication on your domain, a one-click unsubscribe link, and spam complaint rates kept well below 0.3%, and Gmail has been rejecting mail that falls short since late 2025.");
    replaceIn(find1(b, "clean out subscribers who have not opened in a year"), "clean out subscribers who have not opened in a year",
      "clean out subscribers who have not clicked, booked or replied in a year (Apple Mail's privacy protection inflates open rates, so opens alone are no longer a reliable sign of life)");
    replaceIn(find1(b, "email delivers the highest return of any marketing channel."), "email delivers the highest return of any marketing channel.",
      "email consistently ranks among the highest-return channels in marketing, and in Litmus's 2025 State of Email survey most marketers reported earning between $10 and $50 for every $1 spent.");
    replaceIn(find1(b, "Pricing verified at the time of writing, and it changes often"), "Pricing verified at the time of writing, and it changes often",
      "Pricing checked in December 2026, and it changes often");
    appendAfter(find1(b, "because international properties email international inboxes."), "because international properties email international inboxes.",
      " Under POPIA, emailing anyone who is not already a customer needs their prior opt-in consent, and the amended POPIA Regulations of April 2025 make clear that failing to opt out does not count as consent.");
  },

  // Content marketing
  "content-marketing-hotels-attract-guests"(d) {
    const b = d.body;
    replaceIn(find1(b, "FAQ schema on top."), "One question per page, a direct answer in the first two sentences, detail beneath, FAQ schema on top.",
      "One question per page, a direct answer in the first two sentences, and detail beneath. Google stopped showing FAQ rich results in May 2026, so the win now comes from the clear question-and-answer structure on the page itself, which search engines and AI assistants can lift directly.");
    appendAfter(find1(b, "at a marginal cost of nothing, for years."), "at a marginal cost of nothing, for years.",
      " The click is no longer guaranteed, though: Pew Research found in 2025 that Google users clicked a traditional result on 8% of visits when an AI summary appeared, against 15% without one, which is why being the source the summary cites now matters as much as ranking.");
    replaceIn(find1(b, "outranks and out-cites a content farm every time"), "outranks and out-cites a content farm every time", "routinely outranks and out-cites a content farm");
  },

  // Festive playbook
  "festive-season-hotel-marketing-playbook"(d) {
    const b = d.body;
    const months = table(b, (t) => t.rows.some((r) => r.cells[0] === "September"), "months");
    const sep = months.rows.find((r) => r.cells[0] === "September");
    if (sep.cells.filter((c) => c.includes("ensure Hotel Ads rate feed and parity are correct")).length !== 1) fail("September row changed");
    sep.cells = sep.cells.map((c) => c.replace("ensure Hotel Ads rate feed and parity are correct", "ensure your Hotel Center rate feed and parity are correct"));
    replaceIn(find1(b, "Check one unglamorous thing twice:"),
      "Check one unglamorous thing twice: that your direct festive rates are live and correct in the Hotel Ads comparison box, because a parity error during your highest-intent season is a commission machine.",
      "Check one unglamorous thing twice: that your direct festive rates are live and correct in your Hotel Center feed, which powers your prices on Google, because a parity error during your highest-intent season is a commission machine. Google is also moving standalone Hotel campaigns into Search campaigns for Travel from late 2026, with automatic conversion in the first half of 2027 and commission bidding retired, so confirm which campaign type your hotel ads will run under before the season opens.");
    editAroundLink(find1(b, "warm-audience structure from the Meta objectives guide"), "/blog/meta-ads-campaign-types-hotels", {
      after: [".", ". Meta now runs Sales and Leads campaigns on Advantage+ by default, so your past-guest and website-visitor audiences guide the algorithm rather than fence it in: keep them fresh, and use exclusions so spend does not go to guests who have already booked."],
    });
    replaceIn(find1(b, "a topic our next post covers in full."),
      "which is where WhatsApp earns its place on your site, a topic our next post covers in full.", "which is where WhatsApp earns its place on your site.");
    replaceIn(find1(b, "commit three to five months out:"),
      "commit three to five months out: their December is decided between August and early October.",
      "commit well ahead of domestic guests, and much of their December is decided between August and early October.");
    replaceIn(find1(b, "because international travellers commit three to five months ahead"),
      "because international travellers commit three to five months ahead", "because international travellers commit well before domestic guests do");
    replaceIn(find1(b, "Run the August audit this week"),
      "Run the August audit this week, load the calendar, and let the season come to you early and direct.",
      "Put the August audit in your calendar now, load the rates early, and let the season come to you early and direct.");
    replaceIn(find1(b, "before September does what September does"), "before September does what September does", "well before September does what September does");
  },

  // Booking engine
  "booking-engine-setup-direct-reservations"(d) {
    const b = d.body;
    setLinked(find1(b, "RoomRaccoon: all-in-one PMS, channel manager, and booking engine with South African roots"),
      "RoomRaccoon", "https://roomraccoon.com",
      ": all-in-one PMS, channel manager, and booking engine, headquartered in the Netherlands with a Cape Town office and a strong South African customer base");
    const reg = table(b, (t) => (t.caption || "").startsWith("Regional gateways"), "regional");
    setCell(reg, "[DPO Pay](https://www.dpopay.com)", 0, "[DPO Pay](https://www.dpopay.com)", "[DPO Pay](https://dpogroup.com/dpo-pay/)");
    setCell(reg, "[Yoco](https://www.yoco.com)", 2, "~2.95% per card, no monthly fee", "From ~2.95% per online card payment plus a small fixed fee, no monthly fee on the entry plan");
    appendAfter(find1(b, "The two tables below split the commonly shortlisted options along exactly that line."),
      "The two tables below split the commonly shortlisted options along exactly that line.",
      " DPO Pay is owned by Network International and is moving to the Network brand in several African markets, so you may see it listed under that name.");
    const intl = table(b, (t) => (t.caption || "").startsWith("International gateways"), "international");
    intl.caption = "International gateways for properties with overseas guests. Figures are typical published rates and move often. Adyen prices on interchange plus a markup, so confirm current pricing directly with each provider for your turnover and payment mix.";
    setCell(intl, "[Stripe](https://stripe.com)", 3, "Multi-currency checkout and clean booking-engine integrations",
      "Multi-currency checkout and clean booking-engine integrations (South African businesses are served through Stripe's subsidiary Paystack, so confirm eligibility first)");
  },

  // PMS
  "best-pms-independent-boutique-hotels"(d) {
    const b = d.body;
    const t = table(b, (x) => x.rows.some((r) => r.cells[0].startsWith("[Semper]")), "pms");
    setCell(t, "[Semper](https://semperpms.com)", 2, "South African system popular with smaller operators",
      "South African system, part of the NightsBridge group since March 2026 but still run as a separate brand");
    setCell(t, "[RoomRaccoon](https://roomraccoon.com)", 2, "All-in-one with strong local market fit",
      "All-in-one, Netherlands-based with a Cape Town office and strong local market fit");
    const gl = t.rows.find((r) => r.cells[0] === "[Guestline](https://www.theaccessgroup.com/en-gb/hotels/)");
    if (!gl) fail("Guestline row changed");
    gl.cells[0] = "[Guestline](https://www.theaccessgroup.com/en-gb/our-brands/guestline/)";
    setCell(t, gl.cells[0], 2, "Established platform for growing properties", "Established platform, now part of The Access Group's Access Hospitality division");
    setLinked(find1(b, "Semper: South African system popular with guesthouses and lodges"), "Semper", "https://semperpms.com",
      ": South African system popular with guesthouses and lodges, acquired by the NightsBridge group in March 2026 and still run as a separate brand with its own team and product roadmap");
    setLinked(find1(b, "RoomRaccoon: all-in-one with South African roots"), "RoomRaccoon", "https://roomraccoon.com",
      ": all-in-one platform headquartered in the Netherlands, with a Cape Town office and good South African market fit");
    setLinked(find1(b, "Guestline: established platform suited to slightly larger independents"), "Guestline", "https://www.theaccessgroup.com/en-gb/our-brands/guestline/",
      ": established platform, now part of Access Hospitality within The Access Group, suited to slightly larger independents");
  },

  // Agencies
  "best-digital-marketing-agencies-hotels-2026"(d) {
    const b = d.body;
    const t = table(b, (x) => x.headers[0] === "Agency", "agencies");
    setCell(t, "Tambourine", 2, "Independent US hotels wanting one full-service firm", "Independent hotels and resorts in the US and Caribbean wanting one full-service firm");
    setCell(t, "Screen Pilot", 2, "US independent and lifestyle hotels", "Independent and lifestyle hotels in the US and UK");
    setCell(t, "O'Rourke Hospitality Marketing", 2, "Hotels wanting an established hotel-only partner", "Hotels wanting an established hospitality specialist");
    setCell(t, "Gourmet Marketing", 2, "Small independents and B&Bs", "US independent and boutique hotels");
    appendAfter(find1(b, "with strong industry recognition among hoteliers."), "with strong industry recognition among hoteliers.",
      " Sojern has been owned by hospitality technology group RateGain since November 2025, and in March 2026 RateGain merged its Adara travel data business into Sojern under the Sojern name.");
    setText(exactly(b, "Best for: independent US hotels and resorts wanting full-service marketing under one roof."),
      "Best for: independent hotels and resorts, particularly in the US and Caribbean, wanting full-service marketing under one roof.");
    setText(exactly(b, "Best for: US independent and lifestyle hotels focused on digital performance."),
      "Best for: independent and lifestyle hotels in the US and UK focused on digital performance.");
    setText(startsWith(b, "A digital-first agency with a hospitality specialisation"),
      "A digital-first agency for hospitality, travel and leisure brands, covering paid media, SEO, creative, and analytics for independent and branded properties. A 2025 merger with UK agency Ignite added a London office to its Denver headquarters.");
    appendAfter(find1(b, "the reference point for enterprise-scale work."), "the reference point for enterprise-scale work.",
      " Its October 2026 acquisition of Las Vegas agency R&R Partners, its largest to date, made the group bigger still.");
    setText(exactly(b, "Best for: hotels wanting an established, hotel-only marketing partner."),
      "Best for: hotels wanting an established, hospitality-focused marketing partner.");
    setText(exactly(b, "Best for: small independent hotels and B&Bs, particularly in the US."),
      "Best for: independent and boutique hotels in the US, including management companies.");
    setText(startsWith(b, "A small-property specialist known for insisting on website and conversion fundamentals"),
      "A hospitality-focused agency covering SEO, paid media, and conversion-focused website and booking engine work, with an emphasis on getting the foundation right before scaling ad spend, which is the correct order of operations.");
  },
};

/** The one block whose text contains `s` (alias kept short for the jobs above). */
function find1(body, s) {
  const hits = body.filter((x) => x._type === "block" && text(x).includes(s));
  if (hits.length !== 1) fail(`"${s.slice(0, 50)}": expected 1 block, found ${hits.length}`);
  return hits[0];
}

// ---------------------------------------------------------------- run

const [mode, outDir] = process.argv.slice(2);
const only = process.env.ONLY ? process.env.ONLY.split(",") : Object.keys(POSTS);

if (mode === "draft") {
  if (!outDir) fail("usage: draft <outDir>");
  mkdirSync(outDir, { recursive: true });
  const existing = await client.fetch(`*[_id in $ids]._id`, { ids: only.map((s) => `drafts.post-${s}`) });
  // Refuse to clobber drafts someone may be editing in Studio, unless this
  // script made them and is rebuilding on purpose (REBUILD=1).
  if (existing.length && process.env.REBUILD !== "1") fail(`drafts already exist, not overwriting: ${existing.join(", ")}`);
  for (const slug of only) {
    const pub = await client.getDocument(`post-${slug}`);
    if (!pub) fail(`published post not found: ${slug}`);
    const { _rev, _createdAt, _updatedAt, ...doc } = structuredClone(pub);
    POSTS[slug](doc);
    doc.updatedAt = UPDATED_AT;
    const after = dump(doc);
    if (/[—–]/.test(after) && !/[—–]/.test(dump(pub))) fail(`${slug}: em or en dash introduced`);
    writeFileSync(`${outDir}/${slug}.before.txt`, dump(pub));
    writeFileSync(`${outDir}/${slug}.after.txt`, after);
    await client.createOrReplace({ ...doc, _id: `drafts.${pub._id}` });
    console.log(`  draft saved: ${slug}`);
  }
} else if (mode === "publish") {
  for (const slug of only) {
    const id = `post-${slug}`;
    const draft = await client.getDocument(`drafts.${id}`);
    if (!draft) { console.log(`  no draft, skipped: ${slug}`); continue; }
    const { _rev, _createdAt, _updatedAt, ...doc } = draft;
    await client.transaction().createOrReplace({ ...doc, _id: id }).delete(`drafts.${id}`).commit();
    console.log(`  published: ${slug}`);
  }
} else {
  fail("usage: refresh-blog-batch-2.mjs draft <outDir> | publish");
}
console.log("Done.");
