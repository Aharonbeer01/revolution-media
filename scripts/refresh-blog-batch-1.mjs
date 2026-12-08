import { config } from "dotenv";
config({ path: ".env.local", quiet: true });
import { randomUUID } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";

// Blog refresh, Batch 1 (8 Dec 2026): facts-only updates to seven Paid Media,
// Search and AI Visibility posts, per the owner's refresh doc.
//
//   node scripts/refresh-blog-batch-1.mjs draft <outDir>   build each post from
//       its PUBLISHED version + the changes, save as a Sanity draft (invisible
//       on the live site), and write before/after text dumps to <outDir>.
//   node scripts/refresh-blog-batch-1.mjs publish          publish those drafts.
//
// Every edit asserts its anchor text is found exactly once, so a mismatch
// stops the run instead of silently skipping a change. Re-running "draft"
// rebuilds from the published version, so it is safe to repeat.

const UPDATED_AT = "2026-12-08";
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "xoemestg",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const key = () => randomUUID().replace(/-/g, "").slice(0, 12);
const text = (b) => (b.children || []).map((c) => c.text).join("");

function fail(msg) {
  throw new Error(msg);
}

/** The one block whose text satisfies `pred` (blocks only). */
function find(body, pred, label) {
  const hits = body.filter((b) => b._type === "block" && pred(text(b)));
  if (hits.length !== 1) fail(`${label}: expected 1 block, found ${hits.length}`);
  return hits[0];
}
const startsWith = (body, s) => find(body, (t) => t.startsWith(s), `starts "${s.slice(0, 40)}"`);
const includes = (body, s) => find(body, (t) => t.includes(s), `includes "${s.slice(0, 40)}"`);

/** Replace `from` with `to` inside one span of the block, keeping its marks. */
function replaceIn(block, from, to) {
  const spans = block.children.filter((c) => c.text.includes(from));
  if (spans.length !== 1 || spans[0].text.split(from).length !== 2)
    fail(`replaceIn: "${from.slice(0, 50)}" not found exactly once in one span`);
  spans[0].text = spans[0].text.replace(from, to);
}

/** Append plain text to the end of a block. */
function append(block, s) {
  block.children.push({ _type: "span", _key: key(), text: s, marks: [] });
}

/**
 * A new normal paragraph. Segments are strings, or { text, href } for a link,
 * or { text, strong: true } for bold.
 */
function para(...segments) {
  const markDefs = [];
  const children = segments.map((s) => {
    if (typeof s === "string") return { _type: "span", _key: key(), text: s, marks: [] };
    if (s.href) {
      const k = key();
      markDefs.push({ _type: "link", _key: k, href: s.href });
      return { _type: "span", _key: key(), text: s.text, marks: [k] };
    }
    return { _type: "span", _key: key(), text: s.text, marks: s.strong ? ["strong"] : [] };
  });
  return { _type: "block", _key: key(), style: "normal", markDefs, children };
}

/** Replace a block's whole text with plain text, keeping style and list. */
function setText(block, s) {
  block.markDefs = [];
  block.children = [{ _type: "span", _key: key(), text: s, marks: [] }];
}

/**
 * In the one block linking to `href`, replace the sentence `from` (plain text,
 * link text included) with `to`, dropping the link. Only for blocks whose
 * sole mark is that link, so no other formatting is lost.
 */
function stripDeadLink(body, href, from, to) {
  const hits = body.filter((b) => b._type === "block" && (b.markDefs || []).some((m) => m.href === href));
  if (hits.length !== 1) fail(`stripDeadLink: ${href} found in ${hits.length} blocks`);
  const block = hits[0];
  const linkKeys = block.markDefs.filter((m) => m.href === href).map((m) => m._key);
  const otherMarks = block.children.some((c) => (c.marks || []).some((m) => !linkKeys.includes(m)));
  if (block.markDefs.length !== linkKeys.length || otherMarks) fail(`stripDeadLink: ${href} block has other marks`);
  const t = text(block);
  if (t.split(from).length !== 2) fail(`stripDeadLink: sentence not found once for ${href}`);
  setText(block, t.replace(from, to));
}

function insertAfter(body, block, ...blocks) {
  const i = body.indexOf(block);
  if (i === -1) fail("insertAfter: anchor block not in body");
  body.splice(i + 1, 0, ...blocks);
}

/** The block directly after `block` (for sections whose last block is a table). */
function tableAfter(body, headingText) {
  const h = find(body, (t) => t === headingText, `heading "${headingText}"`);
  const t = body[body.indexOf(h) + 1];
  if (t?._type !== "comparisonTable") fail(`no table after "${headingText}"`);
  return t;
}

function setCell(table, rowFirstCell, col, from, to) {
  const rows = table.rows.filter((r) => r.cells[0] === rowFirstCell);
  if (rows.length !== 1) fail(`table row "${rowFirstCell}" not found once`);
  if (rows[0].cells[col] !== from) fail(`cell "${rowFirstCell}"[${col}] is "${rows[0].cells[col]}", expected "${from}"`);
  rows[0].cells[col] = to;
}

// ---------------------------------------------------------------- the posts

const POSTS = {
  // Post 1
  "google-ads-for-hotels-guide-2026"(d) {
    const b = d.body;
    insertAfter(b, startsWith(b, "Google Hotel Ads are the price listings"), para(
      "One change to know about: Google is retiring standalone Hotel campaigns. From late 2026 they migrate into a new format called Search campaigns for Travel, with remaining campaigns converted automatically in the first half of 2027. Your text ads, sponsored hotel cards and booking links then sit in one campaign. Nothing changes for the guest, and free booking links are not affected. What changes is how you bid and report, which we cover in the setup steps below.",
    ));
    setText(startsWith(b, "Start with commission-style or conservative bidding"),
      "Bid per click, and start low. Commission bidding, where you paid Google a percentage of each booking, has been retired, so every paid booking link is now bought per click. Start with a modest fixed cost per click on your own property name and dates. Once your booking engine passes the full booking value back to Google, you can move to automated bidding toward a return target. Two older options, Enhanced CPC and percentage-of-rate bidding, do not exist in the new Search campaigns for Travel, and the automatic bid increase for longer stays has been replaced by a length-of-booking adjustment you set yourself. If an agency or booking engine runs this for you, ask how they bid today and what replaces it.");
    append(startsWith(b, "Most visitors leave without booking."),
      " Since May 2026 Google has been moving Display inventory into Demand Gen campaigns, so new remarketing is best built there.");
    replaceIn(startsWith(b, "One campaign with every keyword in it."),
      "where irrelevant queries quietly drain budget.",
      "where irrelevant queries quietly drain budget. This matters more now that Google's AI Max setting can match your ads to searches well beyond your keyword list.");
    setText(startsWith(b, "Yes, increasingly so. Free booking links"),
      "Yes. Free booking links cost nothing once your rates are connected, and a small per-click budget on top puts your direct rate beside the OTAs. Google is folding Hotel campaigns into Search campaigns for Travel through the first half of 2027, but the placements guests see, and the free links, stay the same.");
  },

  // Post 2
  "google-ads-campaign-types-hotels"(d) {
    const b = d.body;
    const t = tableAfter(b, "The Full Line-Up at a Glance");
    setCell(t, "Hotel campaigns", 0, "Hotel campaigns", "Hotel campaigns (becoming Search campaigns for Travel)");
    setCell(t, "Display", 3, "Remarketing only", "Remarketing only, now built inside Demand Gen");
    insertAfter(b, startsWith(b, "The original and still the workhorse"), para(
      "One setting to understand inside Search is AI Max. It is not a separate campaign type. Switched on, it lets Google match your ads to searches beyond your keywords, adjust headlines and pick landing pages. It left beta in April 2026, and Google has been moving broad-match Search campaigns onto it since September. For a small property it is worth testing only once branded and destination campaigns are tracked properly, and the search terms report needs checking weekly while it runs.",
    ));
    insertAfter(b, startsWith(b, "The industry-specific type"), para(
      "Google is now merging this type into Search. Hotel campaigns began migrating to Search campaigns for Travel in late 2026, and any that remain convert automatically in the first half of 2027. Text ads, sponsored hotel cards and booking links then run from one campaign, with the Hotel Center feed still supplying rates. Percentage-based and Enhanced CPC bidding do not carry over, and impressions are counted differently, so export twelve months of results before your account switches. Free booking links are untouched. The advice does not change: fund Search first, then the hotel placements.",
    ));
    const display = startsWith(b, "Visual banner ads across the Google Display Network");
    display.children[0].text =
      "Since May 2026 Google has been moving Display into Demand Gen, with the migration due to finish in 2027, so treat this as a placement you buy through Demand Gen and not a campaign you build on its own. " +
      display.children[0].text;
    replaceIn(startsWith(b, "The newest type, evolved from Discovery"),
      "The newest type, evolved from Discovery",
      "Evolved from Discovery, and now the home of Display inventory and the old video action campaigns too");
    append(startsWith(b, "Three types exist that hospitality mostly should not touch"),
      " Google began folding Local Services Ads into Performance Max in August 2026, which changes nothing for hotels: the category list still excludes accommodation.");
  },

  // Post 3
  "meta-ads-campaign-types-hotels"(d) {
    const b = d.body;
    setCell(tableAfter(b, "The Six Objectives at a Glance"), "Advantage+", 0, "Advantage+", "Sales with full Advantage+ automation");
    // The live post holds the opening and the entry requirements in one
    // paragraph: replace the opening, keep the requirements as their own block.
    const adv = startsWith(b, "What it is: Meta's automated campaign type");
    const reqAt = text(adv).indexOf("The entry requirements are");
    if (reqAt === -1 || adv.children.length !== 1) fail("Advantage+ paragraph shape changed");
    setText(adv, text(adv).slice(reqAt));
    const opening = para(
      "Advantage+ used to be a separate campaign you chose. It is now where Meta starts you. Pick Sales or Leads in Ads Manager and you land in the Advantage+ setup, with automated audience, placements and budget already switched on. The manual controls are still there, and for a small property they are worth using. Hand Meta full control only once you meet the three conditions below. Until then, keep the automation narrow: fix your locations, supply your own audiences as the starting point, and cap the budget.",
    );
    b.splice(b.indexOf(adv), 0, opening);
    insertAfter(b, startsWith(b, "Copy: the full stack in three lines"), para(
      "Two things look different in Ads Manager from late 2026. Audience targeting defaults to Advantage+ audience, which treats your interests and custom audiences as suggestions and can reach beyond them. Only location and minimum age act as hard limits. And Sales campaigns no longer let you tick placements one by one. Meta decides where the ad runs, and you control it through account-level exclusions and the creative you supply.",
    ));
    const cheat = tableAfter(b, "The Creative Cheat Sheet");
    b.splice(b.indexOf(cheat) + 1, 0, para(
      { text: "Placement note:", strong: true },
      " Sales, Leads and Engagement campaigns now run on Advantage+ placements, with manual placement choice still available for Awareness and Traffic. In practice, every Sales, Leads and Engagement ad needs a vertical 9:16 version and a square or 4:5 version, because you can no longer keep it out of Reels or Stories. To block Audience Network, Marketplace or the right column, use the account-level placement exclusions.",
    ));
    setText(startsWith(b, "Sales, aimed at warm audiences, with a carousel"),
      "Sales. Start with one Sales campaign pointed at past guests and recent website visitors, using a carousel of rooms and one clear offer. Meta now treats those audiences as a starting point and may reach beyond them, so set your locations tightly and watch cost per booking in the first two weeks.");
  },

  // Post 4
  "meta-ads-fill-empty-rooms-off-peak"(d) {
    const b = d.body;
    insertAfter(b, startsWith(b, "Once your database and website traffic have enough volume"), para(
      "One note on how Meta handles these in practice. New campaigns default to Advantage+ audience, which uses the audiences you supply as a starting point and can show ads to people outside them when it expects a better result. Location is the exception: it stays a hard limit. That makes the drive market the one audience you can still define precisely, and it is a good reason to keep past guests and website visitors in their own ad set so you can see what they cost on their own.",
    ));
    append(startsWith(b, "A simple two-layer structure covers most properties"),
      " The conversion layer is a Sales campaign, which now opens in Meta's Advantage+ setup and chooses placements for you. Supply vertical and square versions of each ad so it holds up wherever it runs.");
  },

  // Post 5
  "aeo-for-hotels-ai-recommendations"(d) {
    const b = d.body;
    insertAfter(b, startsWith(b, "That second mechanism is the opportunity."), para(
      "The numbers are no longer small. An ",
      { text: "Allianz Partners survey", href: "https://www.hoteldive.com/news/artificial-intelligence-mainstream-travel-planning-tool/826002/" },
      " run with Ipsos found that 37% of Americans planning summer 2026 travel were using AI to help plan it. Deloitte's 2026 summer travel research put generative AI use for trip planning at 25% of travellers, up from 15% a year earlier. The surveys measure different things, but they point the same way.",
    ));
    append(startsWith(b, "Assistants cross-reference."),
      " Include your Apple Business listing and Bing Places profile in that check, since assistants and maps outside Google read from those too.");
    insertAfter(b, startsWith(b, "Spot-check monthly:"), para(
      "Before measuring anything, confirm the assistants can read your site. Open yourdomain.com/robots.txt and make sure it does not block OAI-SearchBot (the crawler behind ChatGPT's search answers), Claude-SearchBot, PerplexityBot or Bingbot. These are separate from the training crawlers such as GPTBot, so you can allow search access without agreeing to anything else. OpenAI says a robots.txt change takes about 24 hours to show up in search.",
    ));
    setText(startsWith(b, "Yes, and the share is growing."),
      "Yes, though mostly at the research stage for now. Around a quarter to a third of travellers in recent surveys say they use AI to plan trips, and far fewer complete the booking inside an assistant. That is the opportunity for independents: the assistant builds the shortlist, and the guest then books on the property's own site.");
  },

  // Post 6
  "google-search-console-platform-properties-hotels"(d) {
    const b = d.body;
    replaceIn(startsWith(b, "In July 2026, Google launched platform properties"), "In July 2026,", "On 7 July 2026,");
    const insightsBullet = startsWith(b, "Insights report:");
    insertAfter(b, insightsBullet, para(
      "A third report, Achievements, marks milestones your content reaches over a 28-day window.",
    ));
    replaceIn(startsWith(b, "Three practical notes."),
      "The rollout is gradual, so if the platform options have not appeared in your account yet, check back rather than assuming an error.",
      "Google made platform properties available worldwide at the end of July 2026, so the option should now appear in the property selector for every account. After you connect a profile, allow up to 48 hours for the first data to appear.");
    replaceIn(startsWith(b, "Platform properties measure one thing:"),
      "Google Search and Discover", "Google Search, Discover and Google News");
    replaceIn(startsWith(b, "No. Platform properties report Google Search and Discover"),
      "Google Search and Discover performance only", "Google Search, Discover and Google News performance only");
    replaceIn(startsWith(b, "What it does not show is in-platform performance"),
      "Facebook and LinkedIn are also not included at launch, so measurement for those channels stays as it was.",
      "Facebook and LinkedIn are still not supported. The four platforms are Instagram, TikTok, X and YouTube, and Google has not announced any others.");
    setText(startsWith(b, "The feature is rolling out gradually across accounts."),
      "The feature has been available worldwide since the end of July 2026, so most accounts now have it. If you cannot see it, open the property selector in the top left of Search Console and choose to add a property, where the platform options sit beside the usual website types. If it is still missing, check you are signed in to the Google account that owns your Search Console property.");
  },

  // Post 7
  "hotel-marketing-beyond-google"(d) {
    const b = d.body;
    // Change 5b first, so the rename below does not touch the old question.
    setText(find(b, (t) => t === "Do I need Apple Business Connect if I have a Google Business Profile?", "Apple FAQ question"),
      "Do I need an Apple Business listing if I have a Google Business Profile?");
    // Change 1: rename in span text and table cells only, never in hrefs.
    let renamed = 0;
    for (const blk of b) {
      if (blk._type === "block")
        for (const c of blk.children)
          if (c.text.includes("Apple Business Connect")) { c.text = c.text.replaceAll("Apple Business Connect", "Apple Business"); renamed++; }
      if (blk._type === "comparisonTable")
        for (const r of blk.rows)
          r.cells = r.cells.map((cell) => { if (cell.includes("Apple Business Connect")) renamed++; return cell.replaceAll("Apple Business Connect", "Apple Business"); });
    }
    if (renamed === 0) fail("no Apple Business Connect mentions found");
    // Change 2
    insertAfter(b, startsWith(b, "The traveller stepping off a long-haul flight"), para(
      "If you set this up before April 2026, you did it in Apple Business Connect. Apple folded that tool into a single free platform called Apple Business on 14 April 2026, and existing listings moved across automatically. You manage your place card at business.apple.com, and the details also feed Safari, Spotlight, Wallet and Mail. Apple has started selling ads on Maps as well, though only in the United States and Canada for now, so for most properties the free listing is still the whole job.",
    ));
    // Change 3: the claim lives in the intro, not the Bing section.
    replaceIn(startsWith(b, "ChatGPT's live web search draws substantially on Bing's index"),
      "ChatGPT's live web search draws substantially on Bing's index, and so do Microsoft Copilot, DuckDuckGo, and Yahoo.",
      "ChatGPT's search answers come from a mix of sources: OpenAI's own index, built by a crawler called OAI-SearchBot, plus outside search providers that include Microsoft. Bing is no longer the whole story, but it remains the index behind Copilot, DuckDuckGo and Yahoo, and being absent from it closes off several assistants at once.");
    // Change 4: keep the sentence carrying the AEO guide link, drop the
    // crawler names from it, and add the new crawler copy after it.
    const crawl = startsWith(b, "One ten-minute check with outsized consequences");
    replaceIn(crawl, "block GPTBot, ClaudeBot, PerplexityBot, and their peers by default", "block AI crawlers by default");
    const linkSpan = crawl.children.findIndex((c) => (c.marks || []).length);
    const tail = crawl.children[linkSpan + 1];
    const cut = " teaches gets silenced at the door.";
    if (!tail?.text.startsWith(cut)) fail("AEO link sentence shape changed");
    tail.text = cut + " The ones that decide whether you appear in AI answers are the search crawlers: OAI-SearchBot for ChatGPT, Claude-SearchBot for Claude, PerplexityBot for Perplexity, and Bingbot. GPTBot and ClaudeBot are different. They collect training data, and blocking them does not remove you from search answers. Many sites block every AI crawler with one rule and disappear from the answers without meaning to." + tail.text.slice(cut.length);
    setCell(tableAfter(b, "The Forgotten Channels, Ranked"), "AI crawler access (robots.txt)", 1,
      "Letting GPTBot, ClaudeBot, PerplexityBot read your site",
      "Letting OAI-SearchBot, Claude-SearchBot, PerplexityBot, Bingbot read your site");
    // Change 5a: excerpt doubles as the meta description.
    d.excerpt = "Most hotels stop at Google. Bing sits behind Copilot and several AI assistants, Apple Maps answers iPhone users, and Microsoft Clarity shows why bookings fail. Here are the forgotten channels, ranked by effort and payoff.";
    // Change 5c
    replaceIn(startsWith(b, "Yes, for one modern reason above the old ones"),
      "substantially powers ChatGPT search and Copilot",
      "powers Copilot, DuckDuckGo and Yahoo, and is one of the sources behind ChatGPT search");
    // Change 6 (owner decision, 8 Dec): the Bing, Apple and Clarity guides were
    // planned for Batches 8 and 9 and never written. Strip the three forward
    // links and the "coming" wording until they exist.
    stripDeadLink(b, "/blog/bing-for-hotels",
      "The full walkthrough is coming in our dedicated Bing guide, but the verification and sitemap alone close most of the gap.",
      "The verification and sitemap alone close most of the gap.");
    stripDeadLink(b, "/blog/apple-business-connect-hotels",
      " Our Apple Business walkthrough covers every step.", "");
    stripDeadLink(b, "/blog/microsoft-clarity-for-hotels",
      " Full guide coming in our Clarity for hotels post.", "");
    replaceIn(startsWith(b, "Keep the Google foundation, then spend one hour"),
      " The next three posts in this series walk through each one step by step.", "");
    if (JSON.stringify(b).match(/bing-for-hotels|apple-business-connect-hotels|microsoft-clarity-for-hotels/))
      fail("a dead link survived");
    // Change 7 (owner decision, 8 Dec): two leftovers of the old Bing claim.
    setCell(tableAfter(b, "The Forgotten Channels, Ranked"), "Bing Webmaster Tools + Bing Places", 1,
      "The index behind ChatGPT search, Copilot, DuckDuckGo, Yahoo",
      "The index behind Copilot, DuckDuckGo and Yahoo, and one source for ChatGPT search");
    setText(find(b, (t) => t === "Not from Google.", "intro hook"), "Not where most hotel marketers assume.");
  },
};

// ---------------------------------------------------------------- run

function dump(d) {
  const lines = [`EXCERPT: ${d.excerpt}`, `UPDATED: ${d.updatedAt ?? "-"}`];
  for (const b of d.body) {
    if (b._type === "block") {
      const t = b.children.map((c) => {
        const l = (c.marks || []).map((m) => (b.markDefs || []).find((x) => x._key === m)).find(Boolean);
        const s = (c.marks || []).includes("strong") ? `**${c.text}**` : c.text;
        return l ? `[${s}](${l.href})` : s;
      }).join("");
      lines.push(`${b.style}${b.listItem ? "/" + b.listItem : ""}: ${t}`);
    } else if (b._type === "comparisonTable") {
      lines.push(`TABLE: ${b.headers.join(" | ")}`, ...b.rows.map((r) => `  ROW: ${r.cells.join(" | ")}`));
    } else lines.push(`[${b._type}]`);
  }
  return lines.join("\n") + "\n";
}

const [mode, outDir] = process.argv.slice(2);
const only = process.env.ONLY ? process.env.ONLY.split(",") : Object.keys(POSTS);

if (mode === "draft") {
  if (!outDir) fail("usage: draft <outDir>");
  mkdirSync(outDir, { recursive: true });
  for (const slug of only) {
    const pub = await client.getDocument(`post-${slug}`);
    if (!pub) fail(`published post not found: ${slug}`);
    const { _rev, _createdAt, _updatedAt, ...doc } = structuredClone(pub);
    POSTS[slug](doc);
    doc.updatedAt = UPDATED_AT;
    const changed = dump(doc);
    if (/[—–]/.test(changed) && !/[—–]/.test(dump(pub)))
      fail(`${slug}: em or en dash introduced`);
    writeFileSync(`${outDir}/${slug}.before.txt`, dump(pub));
    writeFileSync(`${outDir}/${slug}.after.txt`, changed);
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
  fail("usage: refresh-blog-batch-1.mjs draft <outDir> | publish");
}
console.log("Done.");
