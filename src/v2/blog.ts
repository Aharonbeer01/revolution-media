/*
 * The blog in the rebuilt design. Posts come from Sanity and are rendered on
 * the server as the same markup the approved mockup draws, so site.js only adds
 * the interactions (filters, search, reading progress).
 */
import { toHTML, type PortableTextComponents } from "@portabletext/to-html";
import { sanityClient } from "@/sanity/client";
import { V2_POSTS_QUERY } from "@/sanity/queries";
import { urlFor } from "@/sanity/image";
import { blogCategories } from "@/lib/blog-categories";
import { AUTHOR } from "@/lib/business";
import routes from "./routes.json";
import data from "./blog-data.json";
import picks from "./guide-picks.json";

/* eslint-disable @typescript-eslint/no-explicit-any */

const ROUTES = routes as Record<string, string>;
const KEY_FOR_PATH: Record<string, string> = Object.fromEntries(Object.entries(ROUTES).map(([k, p]) => [p, k]));
const PATHS = data.paths as unknown as [string, string, [string, string][], string, string][];
const CTA = data.cta as unknown as Record<string, [string, string, string, string][]>;

export function esc(s: string) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
const path = (k: string) => ROUTES[k] || "/";

/** One post as site.js knows it. Title and excerpt are HTML-escaped. */
export type RmaPost = { slug: string; path: string; date: string; cat: string; title: string; excerpt: string; rt: number };

const dateFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Johannesburg" });
export const formatDay = (iso: string) => (iso ? dateFmt.format(new Date(iso)) : "");
/** Category names in the design read "and", not "&". */
export const catLabel = (name: string) => String(name || "").replace(/\s*&\s*/g, " and ");
export const readMinutes = (words: number) => Math.max(1, Math.round((words || 0) / 230));

export function toRmaPost(p: any): RmaPost {
  const pth = `/blog/${p.slug}`;
  return {
    slug: KEY_FOR_PATH[pth] || `post-${p.slug}`,
    path: pth,
    date: formatDay(p.publishedAt),
    cat: catLabel(p.category),
    title: esc(p.title),
    excerpt: esc(p.excerpt || ""),
    rt: readMinutes(p.words),
  };
}

/** Every published post, newest first. */
export async function getPosts(): Promise<RmaPost[]> {
  try {
    const raw: any[] = await sanityClient.fetch(V2_POSTS_QUERY);
    return raw.map(toRmaPost);
  } catch {
    return [];
  }
}

/** The list for site.js, safe inside a script tag. */
export const postsJson = (posts: RmaPost[]) => JSON.stringify(posts).replace(/</g, "\\u003c");

export function postRow(x: RmaPost) {
  return `<li><a href="${x.path}"><span class="meta"><span>${x.date}</span><span>${x.cat}</span>${x.rt ? `<span class="rt">${x.rt} min read</span>` : ""}</span><span class="t">${x.title}</span><span class="d">${x.excerpt}</span></a></li>`;
}

/* ---------- hand-picked guides (guide-picks.json) ---------- */
const RETIRING = new Set(picks.retiring.map((s) => `/blog/${s}`));
/** The chosen posts in order, skipping any that are not published. */
const pick = (posts: RmaPost[], slugs: string[] = []) =>
  slugs.map((s) => posts.find((p) => p.path === `/blog/${s}`)).filter((p): p is RmaPost => !!p);

/** Homepage "From the blog": the picks, topped up with the newest posts. */
export function homePosts(posts: RmaPost[]) {
  const chosen = pick(posts, picks.home);
  return chosen.concat(posts.filter((p) => !chosen.includes(p) && !RETIRING.has(p.path))).slice(0, 3);
}

/** Puts a service page's matching guides in its "Related" list, ahead of the services. */
export function withGuides(html: string, service: string, posts: RmaPost[]) {
  const guides = pick(posts, (picks.services as Record<string, string[]>)[service]);
  if (!guides.length) return html;
  const rows = guides
    .map((g) => `<a href="${g.path}"><span class="k">Guide</span><span class="t">${g.title}</span><span class="d">${g.excerpt}</span></a>`)
    .join("");
  return html.replace(/(<div class="rel" id="svRel">)([\s\S]*?)(<\/div>)/, (_, open, old, close) =>
    open + rows + old.replace(/<a href="\/blog\/[\s\S]*?<\/a>/g, "") + close,
  );
}

const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 5l7 7-7 7"></path></svg>`;
export function nextBand(href: string, label: string, k = "Next page") {
  return `<section class="nextp-band"><div class="wrap"><a class="nextp" id="nextp" href="${href}"><span class="k" id="nextK">${k}</span><span class="t"><span id="nextT">${label}</span>${arrow}</span></a></div></section>`;
}

/* ---------- blog index ---------- */
function pathsHtml(posts: RmaPost[]) {
  const by = Object.fromEntries(posts.map((p) => [p.slug, p]));
  const paths = PATHS.map((p) => [p[0], p[1], p[2].filter((x) => by[x[0]]), p[3], p[4]] as const);
  const mins = (items: readonly [string, string][]) => items.reduce((t, x) => t + by[x[0]].rt, 0);
  const tabs = paths
    .map((p, j) => `<button type="button" aria-pressed="${j === 0}" data-i="${j}"><span class="n">0${j + 1}</span><span class="t">${p[0]}</span><span class="m">${mins(p[2])} min</span><span class="q">${p[1]}</span></button>`)
    .join("");
  const p = paths[0];
  const body =
    `<span class="k">${p[2].length} articles &middot; about ${mins(p[2])} minutes in total</span><ol>` +
    p[2].map((x, j) => `<li><a href="${by[x[0]].path}"><span class="pdot">${j + 1}</span><span class="t">${by[x[0]].title}</span><span class="w">${by[x[0]].rt} min</span><span class="why">${x[1]}</span></a></li>`).join("") +
    `</ol><a class="lnk go" href="${path(p[3])}">${p[4]}</a>`;
  return { tabs, body };
}

export function blogIndexHtml(posts: RmaPost[]) {
  const cats = ["All"];
  posts.forEach((x) => cats.includes(x.cat) || cats.push(x.cat));
  const chips = cats
    .map((c) => `<button type="button" aria-pressed="${c === "All"}" data-c="${c}">${c}<span class="cnt">${c === "All" ? posts.length : posts.filter((x) => x.cat === c).length}</span></button>`)
    .join("");
  const f = posts[0];
  const rest = posts.slice(1);
  // Every article is linked in the HTML; "Show more" only reveals the later ones.
  const SHOWN = 8;
  const left = Math.max(0, rest.length - SHOWN);
  const { tabs, body } = pathsHtml(posts);
  const catLinks = blogCategories.map((c) => `<a href="/blog/category/${c.slug}">${catLabel(c.name)}</a>`).join("");
  return `<section class="page-head"><div class="wrap">
    <div class="eyebrow">Blog</div>
    <h1>Insights for hospitality marketers</h1>
    <p class="sub">Practical strategies and industry knowledge to help your property compete.</p>
  </div></section>
  <section class="band light paths-band"><div class="wrap">
    <div class="head"><div class="eyebrow">Start here</div><h2>Reading paths</h2><p class="sub">Pick the problem you want to solve. Each path puts the right articles in the order that makes sense.</p></div>
    <div class="paths">
      <div class="path-tabs" role="group" aria-label="Choose a reading path" id="pathTabs">${tabs}</div>
      <div class="path-body" id="pathBody" aria-live="polite">${body}</div>
    </div>
  </div></section>
  <section class="band light"><div class="wrap">
    <div class="head" style="margin-bottom:28px"><div class="eyebrow">Library</div><h2>Every article</h2></div>
    <div class="blog-tools">
      <div class="chips" role="group" aria-label="Category" id="blogCats">${chips}</div>
      <label class="search"><input id="blogQ" type="search" placeholder="Search articles" aria-label="Search articles" autocomplete="off"></label>
    </div>
    <p class="bcount" id="blogCount" aria-live="polite">${posts.length} articles</p>
    <div id="blogFeat">${f ? `<a class="feat" href="${f.path}"><span class="meta">${f.date} &middot; ${f.cat}</span><span class="t">${f.title}</span><span class="d">${f.excerpt}</span><span class="go">Read the article</span></a>` : ""}</div>
    <ul class="plist" id="blogList">${rest.map((p, i) => (i < SHOWN ? postRow(p) : postRow(p).replace("<li>", "<li hidden>"))).join("")}</ul>
    <div class="more-wrap" id="blogMoreWrap"${left > 0 ? "" : " hidden"}><button class="btn btn-sec" type="button" id="blogMore">Show ${left} more ${left === 1 ? "article" : "articles"}</button></div>
    <nav class="cat-links" aria-label="Blog topics"><span class="k">Browse by topic</span>${catLinks}</nav>
  </div></section>` + nextBand("/contact", "Contact");
}

/* ---------- category pages ---------- */
export function categoryHtml(cat: (typeof blogCategories)[number], posts: RmaPost[]) {
  const intro = esc(cat.intro);
  const phrase = esc(cat.pillarPhrase);
  const introHtml = intro.includes(phrase) ? intro.replace(phrase, `<a href="/blog/${cat.pillarSlug}">${phrase}</a>`) : intro;
  const others = blogCategories.filter((c) => c.slug !== cat.slug).map((c) => `<a href="/blog/category/${c.slug}">${catLabel(c.name)}</a>`).join("");
  return `<section class="page-head"><div class="wrap">
    <a class="crumb" href="/blog">All articles</a>
    <div class="eyebrow">Blog topic</div>
    <h1>${esc(catLabel(cat.name))}</h1>
    <p class="sub cat-intro">${introHtml}</p>
  </div></section>
  <section class="band light"><div class="wrap">
    <div class="head" style="margin-bottom:28px"><div class="eyebrow">Library</div><h2>${posts.length} ${posts.length === 1 ? "article" : "articles"}</h2></div>
    <ul class="plist">${posts.map(postRow).join("")}</ul>
    <nav class="cat-links" aria-label="Other blog topics"><span class="k">Other topics</span>${others}</nav>
  </div></section>` + nextBand("/blog", "All articles");
}

/* ---------- the author ---------- */
export function authorHtml(posts: RmaPost[]) {
  const [linkedin, instagram] = AUTHOR.sameAs;
  const photo = `<img class="author-pic" src="${AUTHOR.photo}" alt="${AUTHOR.photoAlt}" width="640" height="640">`;
  return `<section class="page-head"><div class="wrap">
    <a class="crumb" href="/about">About</a>
    <div class="eyebrow">Author</div>
    <h1>${AUTHOR.name}</h1>
    <p class="sub">${AUTHOR.role}</p>
  </div></section>
  <section class="band light"><div class="wrap story">
    <div><h2>About Aharon</h2>${photo}</div>
    <div class="txt">
      <p>Aharon Beer is the founder of Revolution Media, a digital marketing agency in Johannesburg for travel and hospitality businesses.</p>
      <p>Aharon works with lodges, boutique hotels and private islands in South Africa and internationally, helping them win more direct bookings and rely less on OTAs. You can see some of that work in our <a href="/case-studies">case studies</a>.</p>
      <p>Connect with Aharon on <a href="${linkedin}" target="_blank" rel="me noopener">LinkedIn</a> or <a href="${instagram}" target="_blank" rel="me noopener">Instagram</a>, or <a href="/contact">book a discovery call</a>.</p>
    </div>
  </div></section>
  <section class="band light"><div class="wrap">
    <div class="head" style="margin-bottom:28px"><div class="eyebrow">Library</div><h2>Articles by Aharon</h2></div>
    <ul class="plist">${posts.map(postRow).join("")}</ul>
  </div></section>` + nextBand("/blog", "All articles");
}

/* ---------- one post ---------- */
const blockText = (b: any) => (b?.children || []).map((c: any) => c?.text ?? "").join("").trim();

const components: PortableTextComponents = {
  marks: {
    link: ({ children, value }) => {
      const href = String(value?.href || "");
      const ext = /^https?:\/\//.test(href) && !/^https?:\/\/(www\.)?revolutionmedia\.agency/.test(href);
      const local = href.replace(/^https?:\/\/(www\.)?revolutionmedia\.agency(?=\/|$)/, "") || "/";
      return ext ? `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${children}</a>` : `<a href="${esc(local)}">${children}</a>`;
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return "";
      const src = urlFor(value).width(1200).auto("format").url();
      return `<figure><img src="${esc(src)}" alt="${esc(value.alt || "")}" loading="lazy" decoding="async">${value.caption ? `<figcaption>${esc(value.caption)}</figcaption>` : ""}</figure>`;
    },
    comparisonTable: ({ value }) => {
      const headers: string[] = value?.headers || [];
      const rows: { cells?: string[] }[] = value?.rows || [];
      if (!headers.length || !rows.length) return "";
      const cell = (c: string) => {
        const m = /^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/.exec(c || "");
        return m ? `<a href="${esc(m[2])}" target="_blank" rel="noopener noreferrer">${esc(m[1])}</a>` : esc(c);
      };
      return `<figure><div class="tbl"><table>${value.caption ? `<caption>${esc(value.caption)}</caption>` : ""}<thead><tr>${headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
        .map((r) => `<tr>${(r.cells || []).map((c, i) => (i === 0 ? `<th scope="row">${cell(c)}</th>` : `<td>${cell(c)}</td>`)).join("")}</tr>`)
        .join("")}</tbody></table></div></figure>`;
    },
  },
};
const html = (blocks: any[]) => (blocks.length ? toHTML(blocks, { components }) : "");

/**
 * The article body as the design lays it out: numbered H2 sections with ids for
 * the contents list, tables in a scroller, and the FAQ section as an accordion.
 * Also returns what the schema and reading time need.
 */
export function article(body: any[]) {
  const blocks = Array.isArray(body) ? body : [];
  const out: string[] = [];
  const toc: [string, string][] = [];
  const faqs: [string, string][] = [];
  let words = 0;
  let n = 0;
  let buf: any[] = [];
  const flush = () => {
    out.push(html(buf));
    buf = [];
  };
  const heading = (b: any) => {
    n++;
    const id = `po-h${n}`;
    toc.push([id, blockText(b)]);
    out.push(html([b]).replace(/^<h2>/, `<h2 id="${id}"><span class="n">${n < 10 ? "0" : ""}${n}</span>`));
  };
  for (const b of blocks) if (b?._type === "block") words += blockText(b).split(/\s+/).filter(Boolean).length;

  let i = 0;
  while (i < blocks.length) {
    const b = blocks[i];
    const isH2 = b?._type === "block" && b.style === "h2";
    if (isH2 && /frequently asked/i.test(blockText(b))) {
      flush();
      heading(b);
      i++;
      const items: string[] = [];
      let q: string | null = null;
      let ans: any[] = [];
      const done = () => {
        if (q === null) {
          if (ans.length) items.push(html(ans));
        } else {
          items.push(`<details><summary>${esc(q)}</summary><div class="a">${html(ans)}</div></details>`);
          const text = ans.filter((x) => x?._type === "block").map(blockText).filter(Boolean).join(" ");
          if (text) faqs.push([q, text]);
        }
        ans = [];
      };
      while (i < blocks.length && !(blocks[i]?._type === "block" && blocks[i].style === "h2")) {
        const k = blocks[i];
        if (k?._type === "block" && k.style === "h3") {
          done();
          q = blockText(k);
        } else ans.push(k);
        i++;
      }
      done();
      out.push(`<div class="faqs">${items.join("")}</div>`);
      continue;
    }
    if (isH2) {
      flush();
      heading(b);
    } else buf.push(b);
    i++;
  }
  flush();
  return { html: out.join(""), toc, faqs, words };
}

/** Numbered H3 items under a matching H2, for ranked-list posts. */
export function listItems(body: any[], pattern: RegExp) {
  const blocks = Array.isArray(body) ? body : [];
  const start = blocks.findIndex((b) => b?._type === "block" && b.style === "h2" && pattern.test(blockText(b)));
  if (start < 0) return [];
  const items: string[] = [];
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b?._type !== "block") continue;
    if (b.style === "h2") break;
    if (b.style === "h3") {
      const t = blockText(b).replace(/^\d+\.\s*/, "").trim();
      if (t) items.push(t);
    }
  }
  return items;
}

const tocHtml = (toc: [string, string][]) =>
  toc.map(([id, t], j) => `<a href="#${id}" data-to="${id}"><span>${j < 9 ? "0" : ""}${j + 1}</span>${esc(t)}</a>`).join("");

export function postHtml(post: any, all: RmaPost[], built: ReturnType<typeof article>) {
  const me = toRmaPost({ ...post, words: built.words });
  const catSlug = blogCategories.find((c) => c.name === post.category)?.slug;
  const updated = post.updatedAt || post.publishedAt;
  const cta = CTA[me.cat] || CTA["Strategy and Measurement"];
  const ctaHtml =
    `<span class="k" style="padding-top:18px">Put this to work</span>` +
    cta.map((c) => `<a href="${path(c[0])}"><span class="k">${c[1]}</span><span class="t">${c[2]}</span><span class="d">${c[3]}</span><span class="ar" aria-hidden="true">&rarr;</span></a>`).join("") +
    `<a href="/contact"><span class="k">Talk to us</span><span class="t">Book a free 30-minute discovery call</span><span class="d">We look at your property and tell you where the quickest wins are.</span><span class="ar" aria-hidden="true">&rarr;</span></a>`;
  const others = all.filter((q) => q.path !== me.path && !RETIRING.has(q.path));
  let more = others.filter((q) => q.cat === me.cat).slice(0, 3);
  if (more.length < 3) more = more.concat(others.filter((q) => q.cat !== me.cat).slice(0, 3 - more.length));
  const toc = tocHtml(built.toc);
  const catHtml = catSlug ? `<a href="/blog/category/${catSlug}">${me.cat}</a>` : me.cat;
  return `<section class="page-head"><div class="wrap">
    <a class="crumb" href="/blog">All articles</a>
    <div class="eyebrow" id="poMeta"><time datetime="${esc(post.publishedAt)}">${me.date}</time> &middot; ${catHtml}</div>
    <h1 class="long" id="poTitle">${me.title}</h1>
    <p class="po-by"><img src="${AUTHOR.photo}" alt="${AUTHOR.photoAlt}" width="44" height="44"><span>By <a href="${AUTHOR.path}" rel="author">${AUTHOR.name}</a>, founder of Revolution Media</span></p>
  </div></section>
  <section class="band po"><div class="wrap po-grid">
    <aside class="po-side">
      <div class="po-facts"><div><span class="k">Reading time</span><b id="poRead">${me.rt} min read</b></div><div><span class="k">Last updated</span><b id="poUpd"><time datetime="${esc(updated)}">${formatDay(updated)}</time></b></div></div>
      <nav class="toc" id="poToc" aria-label="In this article">${toc}</nav>
      <p class="po-left" id="poLeft" aria-live="off"></p>
      <button class="lnk" type="button" id="poCopy">Copy link to this article</button>
    </aside>
    <div class="po-main">
      <p class="stand" id="poStand">${me.excerpt}</p>
      <details class="toc-m" id="poTocM"><summary>In this article</summary><nav id="poTocMNav" aria-label="In this article">${toc}</nav></details>
      <div class="prose" id="poBody" data-words="${built.words}">${built.html}</div>
      <div class="po-cta" id="poCta">${ctaHtml}</div>
      <div class="po-src"><p>Get our hotel marketing insights in your Google results</p><div google-add-preferred-source-btn="" data-theme="dark"></div></div>
    </div>
  </div></section>
  <section class="band light"><div class="wrap">
    <div class="head"><div class="eyebrow">Keep reading</div><h2 id="poMoreTitle">More on ${me.cat.toLowerCase()}</h2></div>
    <ul class="plist" id="poMore">${more.map(postRow).join("")}</ul>
  </div></section>`;
}
