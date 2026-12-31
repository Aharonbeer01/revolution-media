// Publishes the approved Phase 4 rewrites (phase-4/merged.json) and the Phase 5 line edit (phase-5/line-edits.json).
// Dry run by default; --publish writes. --rollback puts back the saved posts instead.
// Run: node scripts/seo/publish-phase-4-5.mjs <backup-file> [--rollback] [--publish]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createClient } from "@sanity/client";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const merged = read("./phase-4/merged.json");
const edits = read("./phase-5/line-edits.json");
const [backup] = process.argv.slice(2);
if (!backup || backup.startsWith("--")) throw new Error("give a backup file first");
const rollback = process.argv.includes("--rollback");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const slugs = [...Object.keys(merged), ...Object.keys(edits)];
const docs = await client.fetch('*[_type == "post" && slug.current in $slugs]', { slugs });
const drafts = docs.filter((d) => d._id.startsWith("drafts."));
const live = docs.filter((d) => !d._id.startsWith("drafts."));
console.log(`${live.length} live posts, ${drafts.length} drafts`, drafts.map((d) => d._id));
if (live.length !== slugs.length) throw new Error("some posts were not found");
if (!rollback && !existsSync(backup)) writeFileSync(backup, JSON.stringify(live, null, 1));
const saved = JSON.parse(readFileSync(backup, "utf8"));
const now = new Date().toISOString();
const tx = client.transaction();
for (const slug of slugs) {
  const d = live.find((x) => x.slug.current === slug);
  const old = saved.find((x) => x._id === d._id);
  let next;
  if (rollback) next = { title: old.title, excerpt: old.excerpt, body: old.body, ...(old.updatedAt && { updatedAt: old.updatedAt }) };
  else {
    if (old._rev !== d._rev) throw new Error(`${slug} has changed since the backup`);
    if (merged[slug]) {
      const { title, excerpt, body } = merged[slug];
      // Match the format this post already uses: a plain date or a full timestamp.
      next = { title, excerpt, body, updatedAt: d.updatedAt?.length === 10 ? now.slice(0, 10) : now };
    } else {
      // One reworded line is not an update worth a new date.
      next = { body: structuredClone(d.body) };
      const spans = next.body.flatMap((b) => b.children || []);
      for (const e of edits[slug]) {
        const hits = spans.filter((c) => c._key === e.key && c.text === e.find);
        if (hits.length !== 1) throw new Error(`${slug}: line to change not found`);
        hits[0].text = e.replace;
      }
    }
  }
  const keys = next.body.flatMap((b) => [b, ...(b.children || []), ...(b.markDefs || []), ...(b.rows || [])]).map((x) => x._key);
  if (merged[slug] && !rollback && (keys.includes(undefined) || new Set(keys).size !== keys.length)) throw new Error(`${slug}: missing or repeated keys`);
  console.log(slug, `${d.body.length} blocks -> ${next.body.length}`, d.updatedAt, "->", next.updatedAt || "date unchanged");
  tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set(next));
}
if (process.argv.includes("--publish")) console.log("written", (await tx.commit()).transactionId);
else console.log("dry run, nothing written");
