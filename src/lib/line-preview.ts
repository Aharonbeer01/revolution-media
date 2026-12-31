import lineEdits from "../../scripts/seo/ai-lines/line-edits.json";

/*
 * Local preview of reworded lines that are not in Sanity yet. Only applies when
 * PREVIEW_LINES=1 is set, and never on Vercel. Remove this file once they are
 * published.
 */

/* eslint-disable @typescript-eslint/no-explicit-any */

const ON = process.env.PREVIEW_LINES === "1" && !process.env.VERCEL;
const edits = lineEdits as Record<string, { key: string; find: string; replace: string }[]>;

export function previewLines(post: any) {
  const lines = ON && post?.body ? edits[post.slug] : undefined;
  if (!lines) return post;
  let done = 0;
  const body = post.body.map((b: any) => ({
    ...b,
    ...(b.children && {
      children: b.children.map((c: any) => {
        let text = c.text;
        for (const e of lines) {
          if (e.key !== c._key) continue;
          if (text.split(e.find).length !== 2) throw new Error(`"${post.slug}" has changed since this edit was written`);
          text = text.replace(e.find, () => e.replace);
          done++;
        }
        return { ...c, text };
      }),
    }),
  }));
  if (done !== lines.length) throw new Error(`"${post.slug}": ${done} of ${lines.length} lines found`);
  return { ...post, body };
}
