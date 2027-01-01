// Publishes the approved AI line edits (ai-lines/line-edits.json). Small rewording, so post dates stay as they are.
// Dry run by default; --publish writes. --rollback puts back the saved posts instead.
// Run: node scripts/seo/publish-ai-lines.mjs <backup-file> [--edits=./statements/line-edits.json] [--rollback] [--publish]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createClient } from "@sanity/client";

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const edits = read(process.argv.find((a) => a.startsWith("--edits="))?.slice(8) ?? "./ai-lines/line-edits.json");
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

const slugs = Object.keys(edits);
const docs = await client.fetch('*[_type == "post" && slug.current in $slugs]', { slugs });
const live = docs.filter((d) => !d._id.startsWith("drafts."));
console.log(`${live.length} live posts, ${docs.length - live.length} drafts`);
if (live.length !== slugs.length) throw new Error("some posts were not found");
if (!rollback && !existsSync(backup)) writeFileSync(backup, JSON.stringify(live, null, 1));
const saved = JSON.parse(readFileSync(backup, "utf8"));
const tx = client.transaction();
for (const slug of slugs) {
  const d = live.find((x) => x.slug.current === slug);
  const old = saved.find((x) => x._id === d._id);
  let body = old.body;
  if (!rollback) {
    if (old._rev !== d._rev) throw new Error(`${slug} has changed since the backup`);
    body = structuredClone(d.body);
    const spans = body.flatMap((b) => b.children || []);
    for (const e of edits[slug]) {
      const hits = spans.filter((c) => c._key === e.key && c.text.split(e.find).length === 2);
      if (hits.length !== 1) throw new Error(`${slug}: line to change not found`);
      hits[0].text = hits[0].text.replace(e.find, () => e.replace);
    }
  }
  console.log(slug, rollback ? "put back" : `${edits[slug].length} lines changed`, "date unchanged", d.updatedAt);
  tx.patch(d._id, (p) => p.ifRevisionId(d._rev).set({ body }));
}
if (process.argv.includes("--publish")) console.log("written", (await tx.commit()).transactionId);
else console.log("dry run, nothing written");
