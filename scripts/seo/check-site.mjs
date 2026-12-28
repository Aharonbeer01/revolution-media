// Whole-site SEO check (Phase 6.1 of the brief). Read-only: GET requests only.
// Run: node scripts/seo/check-site.mjs <base-url> [--portal]
//   node scripts/seo/check-site.mjs https://revolutionmedia.agency --portal
//   node scripts/seo/check-site.mjs http://localhost:3104
// Four requests at a time, so it does not load the site. Exits 1 on a failure.
const base = (process.argv[2] || "").replace(/\/$/, "");
if (!/^https?:\/\//.test(base)) throw new Error("give a base URL");
const SITE = "https://revolutionmedia.agency";
const PORTAL = "https://portal.revolutionmedia.agency";
const LIVE = base === SITE;
const UA = "Mozilla/5.0 (compatible; site-check/1.0)";
const RUN_AT = Date.now();

// Every redirect the site should have, each in one permanent hop.
const REDIRECTS = {
  "/referral-program": "/contact",
  "/ambassador": "/contact",
  "/ambassador/login": "/contact",
  "/services/web-design-development": "/services",
  "/blog/ota-dependency-risks-south-african-lodges": "/blog/how-to-reduce-ota-commissions",
  "/blog/google-ads-for-hotels-guide-2026": "/blog/google-ads-campaign-types-hotels",
  "/blog/google-ads-for-hotels-complete-guide": "/blog/google-ads-campaign-types-hotels",
  "/blog/meta-ads-fill-empty-rooms-off-peak": "/blog/meta-ads-campaign-types-hotels",
  "/blog/5-ways-to-reduce-ota-dependency": "/blog/how-to-reduce-ota-commissions",
  "/blog/why-your-hotel-needs-tiktok": "/blog/tiktok-marketing-hotels-vs-instagram",
  "/blog/hotel-seo-rank-higher-direct-bookings": "/blog/aeo-for-hotels-ai-recommendations",
};
const BANNED = [/32 Fairmount/i, /50\+ properties/i, /12\+ countries/i];

const results = new Map();
const note = [];
const group = (name) => results.get(name) || results.set(name, { checked: 0, fails: [] }).get(name);
const check = (name, ok, message) => {
  const g = group(name);
  g.checked++;
  if (!ok) g.fails.push(message);
};

// ---------- fetching ----------
let active = 0, sent = 0;
const waiting = [];
async function slot() {
  if (active >= 4) await new Promise((r) => waiting.push(r));
  active++;
}
async function get(url) {
  await slot();
  try {
    for (let attempt = 0; ; attempt++) {
      try {
        sent++;
        const res = await fetch(url, { redirect: "manual", headers: { "user-agent": UA }, signal: AbortSignal.timeout(20000) });
        const body = /text|json|xml|javascript/.test(res.headers.get("content-type") || "") ? await res.text() : (await res.arrayBuffer(), "");
        const to = res.headers.get("location");
        return { url, status: res.status, headers: res.headers, body, to: to && new URL(to, url).href };
      } catch (e) {
        if (attempt) return { url, status: 0, headers: new Headers(), body: "", to: null, error: String(e.cause?.code || e.name) };
      }
    }
  } finally {
    active--;
    waiting.shift()?.();
  }
}
const all = (list, fn) => Promise.all(list.map(fn));

// ---------- reading HTML ----------
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "\u2014", ndash: "\u2013", middot: "\u00b7", copy: "\u00a9" };
const decode = (s) =>
  s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : +e.slice(1)) : NAMED[e] ?? m);
const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}="([^"]*)"`, "i")); return m ? decode(m[1]) : null; };
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, "gi")) || [];
// Cloudflare hides e-mail addresses from robots; put them back before comparing.
const uncloak = (html) => {
  const read = (hex) => { const k = parseInt(hex.slice(0, 2), 16); let s = ""; for (let i = 2; i < hex.length; i += 2) s += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ k); return s; };
  return html
    .replace(/<(a|span)\b[^>]*data-cfemail="([0-9a-f]+)"[^>]*>[\s\S]*?<\/\1>/gi, (_, t, hex) => read(hex))
    .replace(/\/cdn-cgi\/l\/email-protection#([0-9a-f]+)/gi, (_, hex) => "mailto:" + read(hex));
};
const visible = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");

function parse(page) {
  const html = uncloak(page.body);
  const plain = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ");
  const metas = tags(plain, "meta");
  const meta = (n) => metas.filter((t) => attr(t, "name") === n || attr(t, "property") === n).map((t) => attr(t, "content") ?? "");
  const ld = [], badLd = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { ld.push(JSON.parse(m[1])); } catch { badLd.push(m[1].slice(0, 80)); }
  }
  return {
    html, ld, badLd, metas, meta,
    title: [...plain.matchAll(/<title[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1]).trim()).filter((t, i, a) => a.indexOf(t) === i)[0] ?? "",
    canon: tags(plain, "link").filter((t) => attr(t, "rel") === "canonical").map((t) => attr(t, "href")),
    text: visible(html),
    attrs: [...plain.matchAll(/\s(?:alt|title|aria-label|placeholder|data-d)="([^"]*)"/gi)].map((m) => decode(m[1])),
    hrefs: tags(plain, "a").map((t) => attr(t, "href")).filter(Boolean),
  };
}
const nodes = (x) => Array.isArray(x) ? x.flatMap(nodes) : x && typeof x === "object" ? [x, ...Object.values(x).flatMap(nodes)] : [];
const isType = (n, ...t) => [n["@type"]].flat().some((x) => t.includes(x));
const path = (u) => { const p = new URL(u, SITE); return p.pathname.replace(/(.)\/$/, "$1"); };
const own = (h) => { try { const u = new URL(h, SITE); return u.origin === SITE || u.origin === base; } catch { return false; } };
const around = (s) => { const i = s.indexOf("\u2014"); return `"${s.slice(Math.max(0, i - 40), i + 40).trim()}"`; };

// ---------- sitemap ----------
const map = await get(`${base}/sitemap.xml`);
const entries = [...map.body.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  path: path(m[1].match(/<loc>(.*?)<\/loc>/)[1]), host: new URL(m[1].match(/<loc>(.*?)<\/loc>/)[1]).origin, date: m[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "",
}));
if (map.status !== 200 || !entries.length) {
  console.log(`STOPPED: ${base}/sitemap.xml gave ${map.status || map.error}. ${map.status === 403 ? "The site refused the request, so nothing was checked." : ""}`);
  process.exit(2);
}
const inMap = new Set(entries.map((e) => e.path));

// ---------- crawl: sitemap pages, then anything they link to ----------
const pages = new Map();
const load = async (p) => { const r = await get(base + p); pages.set(p, { ...r, ...(r.status === 200 && /html/.test(r.headers.get("content-type") || "") ? { p: parse(r) } : {}) }); };
await all([...inMap], load);
const linkedFrom = new Map();
for (let round = 0; round < 2; round++) {
  for (const [from, r] of pages) for (const h of r.p?.hrefs ?? []) {
    if (/^(mailto:|tel:|#|javascript:)/.test(h) || !own(h) || /\/cdn-cgi\//.test(h)) continue;
    const to = path(h);
    if (!linkedFrom.has(to)) linkedFrom.set(to, from);
  }
  await all([...linkedFrom.keys()].filter((p) => !pages.has(p)), load);
}

// 1 and 2. Status codes and redirect chains
const S1 = "1. Every page returns 200", S2 = "2. Redirects: one permanent hop to the right page";
for (const [p, r] of pages) {
  if (r.to) check(S1, false, `${p} is linked from ${linkedFrom.get(p) ?? "the sitemap"} but redirects to ${path(r.to)}`);
  else check(S1, r.status === 200, `${p}: ${r.status || r.error}${linkedFrom.get(p) ? `, linked from ${linkedFrom.get(p)}` : ""}`);
}
async function hops(url) {
  const trail = [];
  let r = await get(url);
  while (r.to && trail.length < 6) { trail.push(`${r.status} ${r.to}`); r = await get(r.to); }
  return { trail, status: r.status, end: r.url };
}
await all(Object.entries(REDIRECTS), async ([from, to]) => {
  const h = await hops(base + from);
  check(S2, h.trail.length === 1 && /^30[18]/.test(h.trail[0]) && h.status === 200 && path(h.end) === to, `${from}: ${h.trail.join(" -> ") || "no redirect"}, ends ${h.status}. Expected one hop to ${to}`);
});
if (LIVE) await all(["http://revolutionmedia.agency/", "https://www.revolutionmedia.agency/", "http://www.revolutionmedia.agency/"], async (u) => {
  const h = await hops(u);
  check(S2, h.trail.length === 1 && /^30[18]/.test(h.trail[0]) && h.status === 200, `${u} takes ${h.trail.length} hops: ${h.trail.join(" -> ")}`);
});

// 3. Canonical, title and description on every indexable page
const S3 = "3. Indexable pages: one canonical to itself, title under 60, description 140 to 155";
const noindex = (r) => /noindex/i.test(r.p.meta("robots").join() + (r.headers.get("x-robots-tag") || ""));
const html = [...pages].filter(([, r]) => r.p);
const seen = { title: new Map(), description: new Map() };
for (const [p, r] of html) {
  if (noindex(r)) { check(S3, !inMap.has(p), `${p} is in the sitemap but set to noindex`); continue; }
  const { canon, title } = r.p, desc = r.p.meta("description"), d = desc[0] ?? "";
  check(S3, canon.length === 1 && canon[0].replace(/\/$/, "") === (SITE + p).replace(/\/$/, ""), `${p}: canonical is ${canon.join(", ") || "missing"}`);
  check(S3, title.length > 0 && title.length < 60, `${p}: title is ${title.length} characters: "${title}"`);
  check(S3, desc.length === 1 && d.length >= 140 && d.length <= 155, `${p}: ${desc.length} description(s), ${d.length} characters: "${d}"`);
  for (const [k, v] of [["title", title], ["description", d]]) {
    check(S3, !seen[k].has(v), `${p}: same ${k} as ${seen[k].get(v)}`);
    seen[k].set(v, p);
  }
  if (!inMap.has(p)) note.push(`${p} can be indexed but is not in the sitemap`);
}

// 4. No em dashes: visible text, titles, meta tags, labels and structured data
const S4 = "4. No em dashes in text, titles, meta tags, labels or structured data";
for (const [p, r] of html) {
  const parts = { text: [r.p.text], title: [r.p.title], meta: r.p.metas.map((t) => attr(t, "content") ?? ""), label: r.p.attrs, schema: [JSON.stringify(r.p.ld)] };
  for (const [k, list] of Object.entries(parts)) { const hit = list.find((s) => s.includes("\u2014")); check(S4, !hit, `${p}, ${k}: ${hit && around(hit)}`); }
}
await all(["/feed.xml", "/llms.txt", "/v2/arts.json"], async (p) => {
  const r = await get(base + p), t = decode(r.body);
  check(S4, r.status === 200 && !/\u2014|\\u2014/.test(t), r.status === 200 ? `${p}: ${around(t.replace(/\\u2014/g, "\u2014"))}` : `${p}: ${r.status}`);
});

// 6. Topic pages
const S6 = "6. Category pages: noindex, follow, and out of the sitemap";
const cats = html.filter(([p]) => p.startsWith("/blog/category/"));
check(S6, cats.length > 0, "no category pages found");
for (const [p, r] of cats) {
  const robots = r.p.meta("robots").join();
  check(S6, /noindex/.test(robots) && !/nofollow/.test(robots) && !inMap.has(p), `${p}: robots "${robots}", in sitemap: ${inMap.has(p)}`);
}

// 7. Sitemap dates
const S7 = "7. Sitemap dates are content dates, not build times";
const today = new Date(RUN_AT + 14 * 36e5).toISOString().slice(0, 10);
check(S7, new Set(entries.map((e) => e.date.slice(0, 10))).size > 1, "every page has the same date");
for (const e of entries) {
  check(S7, e.host === SITE, `${e.path}: sitemap address is on ${e.host}`);
  check(S7, /^\d{4}-\d{2}-\d{2}(T00:00:00(\.000)?Z)?$/.test(e.date), `${e.path}: "${e.date}" is missing or carries a time of day`);
  check(S7, e.date.slice(0, 10) <= today, `${e.path}: ${e.date} is in the future`);
}

// 8. Articles
const S8 = "8. Every post: Article schema, Aharon Beer as Person, visible byline";
const posts = html.filter(([p]) => /^\/blog\/[^/]+$/.test(p));
for (const [p, r] of posts) {
  const art = nodes(r.p.ld).filter((n) => isType(n, "Article", "BlogPosting"));
  const a = [art[0]?.author].flat()[0];
  check(S8, art.length === 1, `${p}: ${art.length} Article blocks`);
  check(S8, a && isType(a, "Person") && a.name === "Aharon Beer" && path(a.url ?? "/") === "/about/aharon-beer", `${p}: author is ${JSON.stringify(a)}`);
  check(S8, r.p.hrefs.some((h) => own(h) && path(h) === "/about/aharon-beer"), `${p}: no link to the author page`);
  const day = entries.find((e) => e.path === p)?.date.slice(0, 10), mod = art[0]?.dateModified?.slice(0, 10);
  check(S7, day === mod, `${p}: sitemap says ${day}, the article says ${mod}`);
}

// 9. Business details
const S9 = "9. ProfessionalService schema matches the footer and contact page";
const foot = pages.get("/").p.html.match(/<footer[\s\S]*?<\/footer>/i)?.[0] ?? "";
const flat = (s) => s.replace(/[\s,]+/g, " ").trim().toLowerCase();
const footText = flat(visible(foot)), contact = flat(pages.get("/contact")?.p?.text ?? "");
const footLinks = tags(foot, "a").map((t) => attr(t, "href"));
const biz = nodes(pages.get("/").p.ld).filter((n) => isType(n, "ProfessionalService"));
check(S9, biz.length === 1, `homepage has ${biz.length} ProfessionalService blocks`);
if (biz[0]) {
  const b = biz[0], ad = b.address ?? {};
  for (const [k, v] of Object.entries({ name: b.name, street: ad.streetAddress, city: ad.addressLocality, region: ad.addressRegion, "postal code": ad.postalCode, email: b.email })) {
    check(S9, v && footText.includes(flat(v)), `footer does not show the schema's ${k}: ${v}`);
    if (k !== "name") check(S9, v && contact.includes(flat(v)), `contact page does not show the schema's ${k}: ${v}`);
  }
  check(S9, ad.addressCountry === "ZA" && footText.includes("south africa"), `country: schema ${ad.addressCountry}`);
  check(S9, footLinks.includes(b.contactPoint?.url), `WhatsApp link in the schema (${b.contactPoint?.url}) is not in the footer`);
  const soc = tags(foot.match(/<ul class="soc">[\s\S]*?<\/ul>/)?.[0] ?? "", "a").map((t) => attr(t, "href")).sort().join();
  check(S9, soc === [...(b.sameAs ?? [])].sort().join(), `social links differ: footer ${soc}; schema ${b.sameAs}`);
}
for (const [p, r] of html) for (const n of nodes(r.p.ld).filter((x) => isType(x, "ProfessionalService") && x.address)) check(S9, JSON.stringify(n.address) === JSON.stringify(biz[0]?.address), `${p}: a different address in its schema`);

// Rules that hold everywhere
const SX = "Extra. No banned claims, old address, phone links or broken schema";
for (const [p, r] of html) {
  for (const b of BANNED) check(SX, !b.test(r.p.text + JSON.stringify(r.p.ld)), `${p}: contains ${b}`);
  check(SX, !r.p.hrefs.some((h) => h.startsWith("tel:")), `${p}: has a phone link`);
  check(SX, !r.p.badLd.length, `${p}: structured data that does not parse`);
}

// 5. The client portal
const S5 = "5. Portal: X-Robots-Tag noindex, nofollow on every response";
if (process.argv.includes("--portal")) {
  const login = await get(`${PORTAL}/login`);
  const asset = login.body.match(/(?:src|href)="(\/[^"]+\.js)"/)?.[1], css = login.body.match(/href="(\/[^"]+\.css)"/)?.[1];
  const list = [login, ...(await all(["/", "/favicon.ico", "/manifest.json", "/robots.txt", "/no-such-page-check", asset, css].filter(Boolean), (p) => get(PORTAL + p)))];
  check(S5, asset && css, "could not find a script and a stylesheet on the login page");
  check(S5, list.some((r) => r.to), "no redirect among the responses");
  for (const r of list) {
    const x = r.headers.get("x-robots-tag") ?? "";
    check(S5, /noindex/.test(x) && /nofollow/.test(x), `${r.url} (${r.status || r.error}): ${x || "no header"}`);
  }
  check(S5, parse(login).meta("robots").some((m) => /noindex/.test(m)), "login page has no robots noindex meta tag");
  const robots = list.find((r) => r.url.endsWith("/robots.txt"));
  check(S5, !(robots.status === 200 && /^disallow:\s*\/\s*$/im.test(robots.body)), "robots.txt blocks the portal, so Google cannot see the noindex");
  const plain = await get(PORTAL.replace("https", "http") + "/");
  check(S5, /noindex/.test(plain.headers.get("x-robots-tag") ?? ""), `http://portal.revolutionmedia.agency/ (${plain.status}, to ${plain.to}): no header on this hop`);
} else group(S5).skipped = "not run (add --portal)";

// ---------- report ----------
console.log(`${base}\n${new Date(RUN_AT).toISOString()}. ${sent} requests in ${Math.round((Date.now() - RUN_AT) / 1000)}s. ${inMap.size} sitemap pages, ${pages.size} pages opened, ${posts.length} posts, ${cats.length} category pages.\n`);
let failed = 0;
for (const [name, g] of [...results].sort()) {
  failed += g.fails.length;
  console.log(`${g.skipped ? "SKIP" : g.fails.length ? "FAIL" : "PASS"}  ${name}: ${g.skipped ?? `${g.checked} checks, ${g.fails.length} failed`}`);
  g.fails.forEach((f) => console.log(`        - ${f}`));
}
note.forEach((n) => console.log(`NOTE  ${n}`));
process.exit(failed ? 1 : 0);
