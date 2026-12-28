import merged from "../../scripts/seo/phase-4/merged.json";
import lineEdits from "../../scripts/seo/phase-5/line-edits.json";

/*
 * Local preview of the rewritten posts and single-line edits that are not in
 * Sanity yet. Only applies when PREVIEW_MERGES=1 is set, and never on Vercel.
 * Remove this file once they are published.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ON = process.env.PREVIEW_MERGES === "1" && !process.env.VERCEL;
const edits = lineEdits as Record<string, { key: string; find: string; replace: string }[]>;
const drafts = merged as Record<string, { title: string; excerpt: string; body: any[] }>;

export function previewMerge(post: any) {
  const lines = ON && post?.body ? edits[post.slug] : undefined;
  if (lines) {
    const body = post.body.map((b: any) => ({
      ...b,
      ...(b.children && {
        children: b.children.map((c: any) => {
          const e = lines.find((l) => l.key === c._key);
          if (e && e.find !== c.text) throw new Error(`"${post.slug}" has changed since this edit was written`);
          return e ? { ...c, text: e.replace } : c;
        }),
      }),
    }));
    return { ...post, body };
  }
  const m = ON && post ? drafts[post.slug] : undefined;
  if (!m) return post;
  const next = { ...post, title: m.title, excerpt: m.excerpt };
  if (post.body) next.body = m.body;
  if (post.words) {
    const text = m.body.flatMap((b) => (b.children || []).map((c: any) => c.text)).join(" ");
    next.words = text.split(/\s+/).length;
  }
  return next;
}
