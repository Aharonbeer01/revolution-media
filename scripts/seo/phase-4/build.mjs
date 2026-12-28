// Turns the rewritten drafts (*.md) into Sanity blocks: merged.json. Nothing is sent anywhere.
// Run: node scripts/seo/phase-4/build.mjs
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const dir = new URL("./", import.meta.url);
const out = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith(".md")).sort()) {
  const slug = f.slice(0, -3);
  const lines = readFileSync(new URL(f, dir), "utf8").split("\n");
  const title = lines.shift().replace(/^title: /, "");
  const excerpt = lines.shift().replace(/^excerpt: /, "");
  let n = 0;
  const key = () => `m${(n++).toString(36).padStart(4, "0")}`;
  const block = (text, extra = {}) => {
    const markDefs = [];
    const children = text
      .split(/(\*\*.+?\*\*|\[[^\]]+\]\([^)]+\))/)
      .filter(Boolean)
      .map((t) => {
        const a = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(t);
        const b = /^\*\*(.+)\*\*$/.exec(t);
        if (a) {
          const k = key();
          markDefs.push({ _type: "link", _key: k, href: a[2] });
          return { _type: "span", _key: key(), text: a[1], marks: [k] };
        }
        return { _type: "span", _key: key(), text: b ? b[1] : t, marks: b ? ["strong"] : [] };
      });
    return { _type: "block", _key: key(), style: "normal", ...extra, markDefs, children };
  };
  const body = [];
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l) continue;
    let m;
    if ((m = /^(##|###) (.+)/.exec(l))) body.push(block(m[2], { style: m[1] === "##" ? "h2" : "h3" }));
    else if ((m = /^- (.+)/.exec(l))) body.push(block(m[1], { listItem: "bullet", level: 1 }));
    else if ((m = /^\d+\. (.+)/.exec(l))) body.push(block(m[1], { listItem: "number", level: 1 }));
    else if (l.startsWith("|")) {
      const rows = [];
      while (lines[i]?.startsWith("|")) rows.push(lines[i++].slice(1, -1).split("|").map((c) => c.trim()));
      const table = { _type: "comparisonTable", _key: key(), headers: rows[0], rows: rows.slice(2).map((cells) => ({ _type: "tableRow", _key: key(), cells })) };
      if (lines[i]?.startsWith("caption: ")) table.caption = lines[i].slice(9);
      else i--;
      body.push(table);
    } else body.push(block(l));
  }
  out[slug] = { title, excerpt, body };
}
writeFileSync(new URL("merged.json", dir), JSON.stringify(out, null, 1) + "\n");
for (const [s, d] of Object.entries(out)) console.log(s, d.body.length, "blocks");
