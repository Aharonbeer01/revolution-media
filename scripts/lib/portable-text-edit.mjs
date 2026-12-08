import { randomUUID } from "node:crypto";

// Small, strict helpers for editing Sanity Portable Text post bodies from
// refresh scripts. Every helper fails loudly when its anchor is not found
// exactly once, so a changed post stops the run instead of being skipped.

export const key = () => randomUUID().replace(/-/g, "").slice(0, 12);
export const text = (b) => (b.children || []).map((c) => c.text).join("");

export function fail(msg) {
  throw new Error(msg);
}

/** The one block whose text satisfies `pred`. */
export function find(body, pred, label) {
  const hits = body.filter((b) => b._type === "block" && pred(text(b)));
  if (hits.length !== 1) fail(`${label}: expected 1 block, found ${hits.length}`);
  return hits[0];
}
export const startsWith = (body, s) => find(body, (t) => t.startsWith(s), `starts "${s.slice(0, 40)}"`);
export const includes = (body, s) => find(body, (t) => t.includes(s), `includes "${s.slice(0, 40)}"`);
export const exactly = (body, s) => find(body, (t) => t === s, `exactly "${s.slice(0, 40)}"`);

/** Replace `from` with `to` inside one span of the block, keeping its marks. */
export function replaceIn(block, from, to) {
  const spans = block.children.filter((c) => c.text.includes(from));
  if (spans.length !== 1 || spans[0].text.split(from).length !== 2)
    fail(`replaceIn: "${from.slice(0, 50)}" not found exactly once in one span`);
  spans[0].text = spans[0].text.replace(from, to);
}

/** Insert `s` directly after `anchor` (which must sit in one span). */
export const appendAfter = (block, anchor, s) => replaceIn(block, anchor, anchor + s);

/** Append plain text to the end of a block. */
export function append(block, s) {
  block.children.push({ _type: "span", _key: key(), text: s, marks: [] });
}

/** Replace a block's whole text with plain text, keeping style and list. */
export function setText(block, s) {
  if (block.children.some((c) => (c.marks || []).length)) fail(`setText would drop marks: "${text(block).slice(0, 40)}"`);
  block.markDefs = [];
  block.children = [{ _type: "span", _key: key(), text: s, marks: [] }];
}

/** Rebuild a block as [link](href) followed by plain `rest`, keeping style and list. */
export function setLinked(block, linkText, href, rest) {
  const k = key();
  block.markDefs = [{ _type: "link", _key: k, href }];
  block.children = [
    { _type: "span", _key: key(), text: linkText, marks: [k] },
    { _type: "span", _key: key(), text: rest, marks: [] },
  ];
}

/** Indices of the link span for `href` in a block (exactly one). */
function linkSpanIndex(block, href) {
  const k = (block.markDefs || []).filter((m) => m.href === href).map((m) => m._key);
  const idx = block.children.map((c, i) => ((c.marks || []).some((m) => k.includes(m)) ? i : -1)).filter((i) => i >= 0);
  if (idx.length !== 1) fail(`link ${href}: expected 1 span, found ${idx.length}`);
  return idx[0];
}

/**
 * Edit the text around a link: `before` is [from, to] applied to the end of
 * the span before the link, `linkText` replaces the link's text, `after` is
 * [from, to] applied to the start of the span after it.
 */
export function editAroundLink(block, href, { before, linkText, after }) {
  const i = linkSpanIndex(block, href);
  if (before) {
    const s = block.children[i - 1];
    if (!s?.text.endsWith(before[0])) fail(`editAroundLink ${href}: text before link does not end "${before[0]}"`);
    s.text = s.text.slice(0, -before[0].length) + before[1];
  }
  if (linkText) block.children[i].text = linkText;
  if (after) {
    const s = block.children[i + 1];
    if (!s?.text.startsWith(after[0])) fail(`editAroundLink ${href}: text after link does not start "${after[0]}"`);
    s.text = after[1] + s.text.slice(after[0].length);
  }
}

/** Change a link's href (exactly one link with `from`). */
export function setHref(block, from, to) {
  const defs = (block.markDefs || []).filter((m) => m.href === from);
  if (defs.length !== 1) fail(`setHref: ${from} found ${defs.length} times`);
  defs[0].href = to;
}

/**
 * A new normal paragraph. Segments are strings, { text, href } for a link,
 * or { text, strong: true } for bold.
 */
export function para(...segments) {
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

export function insertAfter(body, block, ...blocks) {
  const i = body.indexOf(block);
  if (i === -1) fail("insertAfter: anchor block not in body");
  body.splice(i + 1, 0, ...blocks);
}

/** The block right after a heading (or other block). */
export function nextBlock(body, block) {
  const b = body[body.indexOf(block) + 1];
  if (!b) fail("nextBlock: none");
  return b;
}

/** The one comparison table whose first header (or caption) matches. */
export function table(body, pred, label) {
  const hits = body.filter((b) => b._type === "comparisonTable" && pred(b));
  if (hits.length !== 1) fail(`table ${label}: expected 1, found ${hits.length}`);
  return hits[0];
}

/** Replace a whole cell, asserting its current value. */
export function setCell(tbl, rowFirstCell, col, from, to) {
  const rows = tbl.rows.filter((r) => r.cells[0] === rowFirstCell);
  if (rows.length !== 1) fail(`table row "${rowFirstCell}" not found once`);
  if (rows[0].cells[col] !== from) fail(`cell "${rowFirstCell}"[${col}] is "${rows[0].cells[col]}", expected "${from}"`);
  rows[0].cells[col] = to;
}

/** Plain-text dump of a post for diffing. */
export function dump(d) {
  const lines = [`TITLE: ${d.title}`, `EXCERPT: ${d.excerpt}`, `UPDATED: ${d.updatedAt ?? "-"}`];
  for (const b of d.body) {
    if (b._type === "block") {
      const t = b.children.map((c) => {
        const l = (c.marks || []).map((m) => (b.markDefs || []).find((x) => x._key === m)).find(Boolean);
        const s = (c.marks || []).includes("strong") ? `**${c.text}**` : c.text;
        return l ? `[${s}](${l.href})` : s;
      }).join("");
      lines.push(`${b.style}${b.listItem ? "/" + b.listItem : ""}: ${t}`);
    } else if (b._type === "comparisonTable") {
      lines.push(`TABLE: ${b.caption ?? ""}`, `  HEAD: ${b.headers.join(" | ")}`, ...b.rows.map((r) => `  ROW: ${r.cells.join(" | ")}`));
    } else lines.push(`[${b._type}]`);
  }
  return lines.join("\n") + "\n";
}
