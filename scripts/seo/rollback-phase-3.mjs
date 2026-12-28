// Puts the three merged posts back to their text from before Phase 3.
// Dry run by default; add --publish to write. Deploy the code rollback (c4e723f) with it.
// Run: node scripts/seo/rollback-phase-3.mjs <backup-file> [--publish]
import { readFileSync } from "node:fs";
import { createClient } from "@sanity/client";

const { retired } = JSON.parse(readFileSync(new URL("../../src/v2/guide-picks.json", import.meta.url), "utf8"));
const saved = JSON.parse(readFileSync(process.argv[2], "utf8")).filter((d) => !retired.includes(d.slug.current));
if (saved.length !== 3) throw new Error("the backup should hold the three merged posts");
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: "2026-03-26",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
  perspective: "raw",
});
const tx = client.transaction();
for (const { _id, title, excerpt, body, updatedAt } of saved) {
  const live = await client.getDocument(_id);
  console.log(_id, `${live.body.length} blocks -> ${body.length}`, live.updatedAt, "->", updatedAt);
  tx.patch(_id, (p) => p.ifRevisionId(live._rev).set({ title, excerpt, body, updatedAt }));
}
if (process.argv.includes("--publish")) console.log("restored", (await tx.commit()).transactionId);
else console.log("dry run, nothing written");
