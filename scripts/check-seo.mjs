// Checks title and description lengths: titles up to 60 characters,
// descriptions 140 to 155. Run: node scripts/check-seo.mjs
import { readFileSync } from "node:fs";
const read = (f) => readFileSync(new URL(`../src/lib/${f}`, import.meta.url), "utf8");
let bad = 0;
const check = (kind, s, min, max) => {
  if (s.length < min || s.length > max) {
    bad++;
    console.log(`${kind} ${s.length}: ${s}`);
  }
};
const seo = read("page-seo.ts");
const titles = [...seo.matchAll(/^    title: "(.*)",$/gm)].map((m) => m[1]);
const descs = [...(seo + read("blog-categories.ts")).matchAll(/escription:\s+"(.*)",$/gm)].map((m) => m[1]);
titles.forEach((t) => check("title", t, 1, 60));
descs.forEach((d) => check("description", d, 140, 155));
for (const list of [titles, descs]) if (new Set(list).size !== list.length) { bad++; console.log("duplicate text found"); }
console.log(`${titles.length} titles, ${descs.length} descriptions, ${bad} problems`);
process.exit(bad ? 1 : 0);
