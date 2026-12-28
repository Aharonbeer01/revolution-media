import edits from "../../scripts/seo/phase-2-links.json";

/*
 * Local preview of link edits that are not in Sanity yet. Only applies when
 * PREVIEW_LINK_EDITS=1 is set, and never on Vercel, so the live site always
 * shows what is published. Remove this file once the edits are published.
 *
 * In "from" and "to", [[...]] marks the linked words.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

type Edit = { post: string; from: string; to: string; href: string; oldHref?: string };
const ON = process.env.PREVIEW_LINK_EDITS === "1" && !process.env.VERCEL;
const path = (h: string) => String(h || "").replace(/^https?:\/\/(www\.)?revolutionmedia\.agency/, "");

export function applyEdit(body: any[], e: Edit, id: string) {
  const plain = e.from.replace(/\[\[|\]\]/g, "");
  const text = (b: any) => (b.children || []).map((c: any) => c.text ?? "").join("");
  const hits = body.filter((b) => b?._type === "block" && text(b).split(plain).length === 2);
  if (hits.length !== 1) throw new Error(`${e.post}: "${plain}" found in ${hits.length} blocks`);
  const b = hits[0];
  const start = text(b).indexOf(plain);
  const end = start + plain.length;
  const before: any[] = [];
  const after: any[] = [];
  const inside: any[] = [];
  let at = 0;
  for (const c of b.children) {
    const t = c.text ?? "";
    const cut = (from: number, to: number, list: any[]) => {
      const s = t.slice(Math.max(0, from - at), Math.max(0, to - at));
      if (s) list.push({ ...c, _key: `${c._key}${list === before ? "" : list === after ? "z" : "m"}`, text: s });
    };
    cut(at, Math.min(at + t.length, start), before);
    cut(Math.max(at, start), Math.min(at + t.length, end), inside);
    cut(Math.max(at, end), at + t.length, after);
    at += t.length;
  }
  const defs: any[] = b.markDefs || [];
  const isLink = (m: string) => defs.some((d) => d._key === m && d._type === "link");
  const old = inside.flatMap((c) => c.marks || []).filter(isLink);
  if (e.oldHref ? !old.some((m) => path(defs.find((d) => d._key === m).href) === e.oldHref) : old.length)
    throw new Error(`${e.post}: unexpected link state at "${plain}"`);
  // Keep any styling (bold and so on) that covers the whole phrase.
  const marks = (inside[0].marks || []).filter((m: string) => !isLink(m) && inside.every((c) => (c.marks || []).includes(m)));
  const parts = e.to.split(/\[\[|\]\]/).map((t, i) => ({ _type: "span", _key: `${id}${i}`, text: t, marks: i % 2 ? [...marks, id] : marks }));
  b.children = [...before, ...parts.filter((p) => p.text), ...after];
  const used = new Set(b.children.flatMap((c: any) => c.marks || []));
  b.markDefs = defs.concat({ _type: "link", _key: id, href: e.href }).filter((d) => used.has(d._key));
}

export function previewLinks<T extends { slug?: string; body?: any[] } | null>(post: T): T {
  if (!ON || !post?.body) return post;
  const copy = structuredClone(post);
  (edits as Edit[]).forEach((e, i) => e.post === post.slug && applyEdit(copy!.body!, e, `p2l${i}`));
  return copy;
}
