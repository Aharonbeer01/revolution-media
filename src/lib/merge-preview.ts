import merged from "../../scripts/seo/phase-4/merged.json";

/*
 * Local preview of the rewritten posts, which are not in Sanity yet. Only applies
 * when PREVIEW_MERGES=1 is set, and never on Vercel. Remove this file once the
 * rewritten posts are published.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ON = process.env.PREVIEW_MERGES === "1" && !process.env.VERCEL;
const drafts = merged as Record<string, { title: string; excerpt: string; body: any[] }>;

export function previewMerge(post: any) {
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
