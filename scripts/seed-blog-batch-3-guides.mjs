/**
 * Batch 3: three new guides (Bing, Apple Maps, Microsoft Clarity) and the links
 * back to them from "Hotel Marketing Beyond Google".
 *
 *   node scripts/seed-blog-batch-3-guides.mjs draft     save as Sanity drafts (REBUILD=1 to overwrite)
 *   node scripts/seed-blog-batch-3-guides.mjs publish   make those drafts live
 *
 * The copy lives in scripts/blog-batch-3/*.md.
 */
import { config } from "dotenv";
config({ path: ".env.local", quiet: true });
import { readFileSync } from "node:fs";
import { createClient } from "@sanity/client";
import { key as randomKey, fail, append, includes, dump } from "./lib/portable-text-edit.mjs";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "xoemestg",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

const POSTS = [
  {
    slug: "bing-for-hotels",
    title: "Bing for Hotels: The Listing Behind Copilot and Part of ChatGPT",
    category: "Paid Media & Search",
    excerpt:
      "Bing feeds Copilot, DuckDuckGo and part of ChatGPT search. How to claim your hotel's Bing listing, import your Google setup and see where AI cites you.",
  },
  {
    slug: "apple-maps-for-hotels",
    title: "Apple Maps for Hotels: How to Claim and Improve Your Listing",
    category: "Paid Media & Search",
    excerpt:
      "Apple Business replaced Business Connect in 2026. How to claim your hotel on Apple Maps, fix the pin, add your own booking link and use Showcases.",
  },
  {
    slug: "microsoft-clarity-for-hotels",
    title: "Microsoft Clarity for Hotels: See Why Guests Leave Without Booking",
    category: "Strategy & Measurement",
    excerpt:
      "Microsoft Clarity is free and shows where guests give up on your website. Setup, consent for EU and UK visitors, booking engine blind spots and a routine.",
  },
];

function normaliseHref(href) {
  if (!href) return href;
  const m = href.match(/^https?:\/\/\/?(.*)$/);
  if (m && (m[1].startsWith("/") || !m[1].includes("."))) {
    return m[1].startsWith("/") ? m[1] : `/${m[1]}`;
  }
  return href;
}
function parseInline(text) {
  const children = [];
  const markDefs = [];
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match;
  const pushText = (segment, extraMarks) => {
    if (!segment) return;
    const parts = segment.split(/(\*\*[^*]+\*\*)/g);
    for (const part of parts) {
      if (!part) continue;
      if (part.startsWith("**") && part.endsWith("**")) {
        children.push({ _type: "span", _key: randomKey(), text: part.slice(2, -2), marks: ["strong", ...(extraMarks || [])] });
      } else {
        children.push({ _type: "span", _key: randomKey(), text: part, marks: [...(extraMarks || [])] });
      }
    }
  };
  while ((match = linkRegex.exec(text)) !== null) {
    pushText(text.slice(lastIndex, match.index));
    const linkKey = randomKey();
    markDefs.push({ _type: "link", _key: linkKey, href: normaliseHref(match[2]) });
    pushText(match[1], [linkKey]);
    lastIndex = linkRegex.lastIndex;
  }
  pushText(text.slice(lastIndex));
  if (children.length === 0) children.push({ _type: "span", _key: randomKey(), text: "", marks: [] });
  return { children, markDefs };
}
function makeBlock(style, text) {
  const { children, markDefs } = parseInline(text);
  return { _type: "block", _key: randomKey(), style, markDefs, children };
}
function makeListItem(text, listItem, level) {
  const { children, markDefs } = parseInline(text);
  return { _type: "block", _key: randomKey(), style: "normal", level, listItem, markDefs, children };
}
function parseTable(lines) {
  const splitRow = (line) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
  const headers = splitRow(lines[0]);
  const rows = [];
  for (let i = 2; i < lines.length; i++) rows.push({ _type: "tableRow", _key: randomKey(), cells: splitRow(lines[i]) });
  return { _type: "comparisonTable", _key: randomKey(), headers, rows };
}
function isTableSeparator(line) { return /^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(line.trim()); }
function isTableRow(line) { return /^\s*\|.*\|\s*$/.test(line); }
function markdownToPortableText(markdown) {
  const blocks = [];
  const lines = markdown.split("\n");
  let i = 0;
  while (i < lines.length) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line) { i++; continue; }
    if (isTableRow(raw) && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const tableLines = [];
      while (i < lines.length && isTableRow(lines[i])) { tableLines.push(lines[i]); i++; }
      blocks.push(parseTable(tableLines));
      continue;
    }
    if (line.startsWith("# ")) { i++; continue; }
    if (line.startsWith("### ")) { blocks.push(makeBlock("h3", line.slice(4).trim())); i++; continue; }
    if (line.startsWith("## ")) { blocks.push(makeBlock("h2", line.slice(3).trim())); i++; continue; }
    if (/^[-*]\s+/.test(line)) { blocks.push(makeListItem(line.replace(/^[-*]\s+/, ""), "bullet", 1)); i++; continue; }
    if (/^\d+\.\s+/.test(line)) { blocks.push(makeListItem(line.replace(/^\d+\.\s+/, ""), "number", 1)); i++; continue; }
    blocks.push(makeBlock("normal", line));
    i++;
  }
  return blocks;
}

/** " Our <link> ..." added to the end of a paragraph. */
function appendLinked(block, before, linkText, href, after) {
  const k = randomKey();
  (block.markDefs ||= []).push({ _type: "link", _key: k, href });
  append(block, before);
  block.children.push(
    { _type: "span", _key: randomKey(), text: linkText, marks: [k] },
    { _type: "span", _key: randomKey(), text: after, marks: [] },
  );
}

const GATEWAY = "post-hotel-marketing-beyond-google";
function linkGateway(doc) {
  const b = doc.body;
  appendLinked(includes(b, "Treat Bing as two quick jobs"), " For the full walkthrough, see our ", "Bing guide for hotels", "/blog/bing-for-hotels", ".");
  appendLinked(includes(b, "you did it in Apple Business Connect"), " Our guide to ", "Apple Maps for hotels", "/blog/apple-maps-for-hotels", " takes you through it step by step.");
  appendLinked(includes(b, "GA4 tells you a visitor left at the rates page"), " Our ", "Microsoft Clarity guide for hotels", "/blog/microsoft-clarity-for-hotels", " covers setup, consent and what it can see of your booking engine.");
}

const mode = process.argv[2];
const ids = [...POSTS.map((p) => `post-${p.slug}`), GATEWAY];

if (mode === "draft") {
  const existing = await client.fetch("*[_id in $ids]._id", { ids: ids.map((i) => `drafts.${i}`) });
  if (existing.length && process.env.REBUILD !== "1") fail(`drafts already exist: ${existing.join(", ")}`);
  const now = new Date().toISOString();
  for (const p of POSTS) {
    if (await client.getDocument(`post-${p.slug}`)) fail(`already published: ${p.slug}`);
    const doc = {
      _type: "post", _id: `drafts.post-${p.slug}`, title: p.title, slug: { _type: "slug", current: p.slug },
      excerpt: p.excerpt, category: p.category, author: "Revolution Media", publishedAt: now,
      body: markdownToPortableText(readFileSync(new URL(`./blog-batch-3/${p.slug}.md`, import.meta.url), "utf8")),
    };
    if (/[—–]/.test(dump(doc))) fail(`${p.slug}: em or en dash`);
    await client.createOrReplace(doc);
    console.log(`  draft saved: ${p.slug} (excerpt ${p.excerpt.length} chars, ${doc.body.length} blocks)`);
  }
  const { _rev, _createdAt, _updatedAt, ...g } = await client.getDocument(GATEWAY);
  linkGateway(g);
  g.updatedAt = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
  await client.createOrReplace({ ...g, _id: `drafts.${GATEWAY}` });
  console.log("  draft saved: hotel-marketing-beyond-google (3 links added)");
} else if (mode === "publish") {
  const now = new Date().toISOString();
  const tx = client.transaction();
  for (const id of ids) {
    const draft = await client.getDocument(`drafts.${id}`);
    if (!draft) fail(`no draft: ${id}`);
    const { _rev, _createdAt, _updatedAt, ...doc } = draft;
    if (id === GATEWAY) doc.updatedAt = new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Johannesburg" });
    else doc.publishedAt = now;
    tx.createOrReplace({ ...doc, _id: id }).delete(`drafts.${id}`);
  }
  await tx.commit(); // all or nothing, so no link points at a missing post
  console.log(`  published: ${ids.join(", ")}`);
} else fail("usage: seed-blog-batch-3-guides.mjs draft | publish");
