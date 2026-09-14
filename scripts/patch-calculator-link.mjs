import { config } from "dotenv"; config({ path: ".env.local" });
import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";

// Phase 1a: link the OTA commission calculator from the commissions guide,
// immediately above the "Do OTAs Bring Value" section, per the redesign brief.
// Idempotent: re-running will not insert a second lead-in.

const client = createClient({ projectId:"xoemestg", dataset:"production", apiVersion:"2026-03-26", token: process.env.SANITY_API_WRITE_TOKEN, useCdn:false });
const key = () => randomUUID().replace(/-/g, "").slice(0, 12);
const SLUG = "how-to-reduce-ota-commissions";
const HREF = "/tools/ota-commission-calculator";

const doc = await client.fetch(`*[_type=="post" && slug.current==$s][0]{ _id, body }`, { s: SLUG });
if (!doc?._id) throw new Error("post not found");

const already = JSON.stringify(doc.body).includes(HREF);
if (already) { console.log("Lead-in already present, nothing to do."); process.exit(0); }

const idx = doc.body.findIndex(
  (b) => b?._type === "block" && b?.style === "h2" &&
    /^do otas bring value/i.test((b.children?.[0]?.text || "").trim()),
);
if (idx === -1) throw new Error("target heading not found");

const linkKey = key();
const leadIn = {
  _type: "block", _key: key(), style: "normal",
  markDefs: [{ _type: "link", _key: linkKey, href: HREF }],
  children: [
    { _type: "span", _key: key(), text: "Before weighing that up, put your own numbers to it: our ", marks: [] },
    { _type: "span", _key: key(), text: "OTA commission calculator", marks: [linkKey] },
    { _type: "span", _key: key(), text: " shows what your property pays in commission over a year, and what it could keep by winning those guests directly.", marks: [] },
  ],
};

const body = [...doc.body.slice(0, idx), leadIn, ...doc.body.slice(idx)];
await client.patch(doc._id).set({ body }).commit();
console.log(`Inserted calculator lead-in before block ${idx} ("Do OTAs Bring Value").`);
