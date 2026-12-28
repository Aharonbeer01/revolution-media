// Publishes the approved Phase 2 link edits (phase-2-links.json) to the live posts.
// Dry run by default; add --publish to write. Saves the original bodies first.
// Run: node scripts/seo/publish-phase-2-links.mjs <backup-file> [--publish]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createClient } from "@sanity/client";

const edits = JSON.parse(readFileSync(new URL("./phase-2-links.json", import.meta.url), "utf8"));
const [backup] = process.argv.slice(2);
const publish = process.argv.includes("--publish");
const path = (h) => String(h || "").replace(/^https?:\/\/(www\.)?revolutionmedia\.agency/, "");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});

// In "from" and "to", [[...]] marks the linked words.
function applyEdit(body, e, id) {
  const plain = e.from.replace(/\[\[|\]\]/g, "");
  const text = (b) => (b.children || []).map((c) => c.text ?? "").join("");
  const hits = body.filter((b) => b?._type === "block" && text(b).split(plain).length === 2);
  if (hits.length !== 1) throw new Error(`${e.post}: "${plain}" found in ${hits.length} blocks`);
  const b = hits[0];
  const start = text(b).indexOf(plain);
  const end = start + plain.length;
  const before = [];
  const after = [];
  const inside = [];
  let at = 0;
  for (const c of b.children) {
    const t = c.text ?? "";
    const cut = (from, to, list) => {
      const s = t.slice(Math.max(0, from - at), Math.max(0, to - at));
      if (s) list.push({ ...c, _key: `${c._key}${list === before ? "" : list === after ? "z" : "m"}`, text: s });
    };
    cut(at, Math.min(at + t.length, start), before);
    cut(Math.max(at, start), Math.min(at + t.length, end), inside);
    cut(Math.max(at, end), at + t.length, after);
    at += t.length;
  }
  const defs = b.markDefs || [];
  const isLink = (m) => defs.some((d) => d._key === m && d._type === "link");
  const old = inside.flatMap((c) => c.marks || []).filter(isLink);
  if (e.oldHref ? !old.some((m) => path(defs.find((d) => d._key === m).href) === e.oldHref) : old.length)
    throw new Error(`${e.post}: unexpected link state at "${plain}"`);
  // Keep any styling (bold and so on) that covers the whole phrase.
  const marks = (inside[0].marks || []).filter((m) => !isLink(m) && inside.every((c) => (c.marks || []).includes(m)));
  const parts = e.to.split(/\[\[|\]\]/).map((t, i) => ({ _type: "span", _key: `${id}${i}`, text: t, marks: i % 2 ? [...marks, id] : marks }));
  b.children = [...before, ...parts.filter((p) => p.text), ...after];
  const used = new Set(b.children.flatMap((c) => c.marks || []));
  b.markDefs = defs.concat({ _type: "link", _key: id, href: e.href }).filter((d) => used.has(d._key));
}


const slugs = [...new Set(edits.map((e) => e.post))];
const docs = await client.fetch('*[_type == "post" && slug.current in $slugs]', { slugs });
const drafts = docs.filter((d) => d._id.startsWith("drafts."));
const live = docs.filter((d) => !d._id.startsWith("drafts."));
console.log(`${live.length} live posts, ${drafts.length} drafts`, drafts.map((d) => d._id));
if (live.length !== slugs.length) throw new Error("some posts were not found");
if (!existsSync(backup)) writeFileSync(backup, JSON.stringify(live, null, 1));
const tx = client.transaction();
for (const d of live) {
  const body = structuredClone(d.body);
  const mine = edits.map((e, i) => [e, `p2l${i}`]).filter(([e]) => e.post === d.slug.current);
  mine.forEach(([e, id]) => applyEdit(body, e, id));
  for (const b of body) {
    const keys = (b.children || []).map((c) => c._key);
    if (new Set(keys).size !== keys.length) throw new Error(`${d.slug.current}: duplicate keys in ${b._key}`);
  }
  const changed = body.filter((b, i) => JSON.stringify(b) !== JSON.stringify(d.body[i])).length;
  console.log(d.slug.current, `${mine.length} edits in ${changed} blocks`);
  tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set({ body }));
}
if (publish) console.log("published", (await tx.commit()).transactionId);
else console.log("dry run, nothing written");
