// Publishes the approved merged posts (phase-3/merged.json) over the three posts that stay.
// Dry run by default; add --publish to write. Saves the original posts first.
// Run: node scripts/seo/publish-phase-3-merges.mjs <backup-file> [--publish]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createClient } from "@sanity/client";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const merged = read("./phase-3/merged.json");
const { retired } = read("../../src/v2/guide-picks.json");
const [backup] = process.argv.slice(2);
if (!backup || backup.startsWith("--")) throw new Error("give a backup file first");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});

const slugs = Object.keys(merged);
const docs = await client.fetch('*[_type == "post" && slug.current in $slugs]', { slugs: [...slugs, ...retired] });
const drafts = docs.filter((d) => d._id.startsWith("drafts."));
const live = docs.filter((d) => !d._id.startsWith("drafts."));
console.log(`${live.length} live posts, ${drafts.length} drafts`, drafts.map((d) => d._id));
if (live.length !== slugs.length + retired.length) throw new Error("some posts were not found");
if (!existsSync(backup)) writeFileSync(backup, JSON.stringify(live, null, 1));
const now = new Date().toISOString();
const tx = client.transaction();
for (const slug of slugs) {
  const d = live.find((x) => x.slug.current === slug);
  const { title, excerpt, body } = merged[slug];
  const keys = body.flatMap((b) => [b, ...(b.children || []), ...(b.markDefs || []), ...(b.rows || [])]).map((x) => x._key);
  if (keys.includes(undefined) || new Set(keys).size !== keys.length) throw new Error(`${slug}: missing or repeated keys`);
  // Match the format this post already uses: a plain date or a full timestamp.
  const updatedAt = d.updatedAt?.length === 10 ? now.slice(0, 10) : now;
  console.log(slug, `${d.body.length} blocks -> ${body.length}`, d.updatedAt, "->", updatedAt);
  tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set({ title, excerpt, body, updatedAt }));
}
if (process.argv.includes("--publish")) console.log("published", (await tx.commit()).transactionId);
else console.log("dry run, nothing written");
