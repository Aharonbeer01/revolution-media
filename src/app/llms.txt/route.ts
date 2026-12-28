import { SITE_URL } from "@/lib/constants";
import pages from "@/v2/pages.json";
import routes from "@/v2/routes.json";
import { caseStudies } from "@/lib/case-studies";
import { blogCategories } from "@/lib/blog-categories";
import { getPosts } from "@/v2/blog";
import { services as oldServices } from "@/lib/services";
import { describe } from "@/v2/meta";

/*
 * llms.txt: a plain map of the site for AI assistants (https://llmstxt.org).
 * Built from the same data as the pages, so it stays current. No prices, and
 * only the proof numbers the site is allowed to state.
 */

export const revalidate = 3600;

type Meta = { name: string; path: string; h1: string; sub: string };
const PAGES = pages as unknown as Record<string, Meta>;
const ROUTES = routes as Record<string, string>;

const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const line = (title: string, path: string, note?: string) => `- [${title}](${SITE_URL}${path === "/" ? "" : path})${note ? `: ${note}` : ""}`;

export async function GET() {
  const services = Object.entries(ROUTES)
    .filter(([, p]) => p.startsWith("/services/"))
    .map(([k, p]) => line(PAGES[k]?.name || k, p, oldServices.find((s) => s.slug === k)?.shortDescription ?? describe(PAGES[k]?.sub || "")));
  const posts = await getPosts();

  const body = [
    "# Revolution Media Agency",
    "",
    "> Digital marketing for hotels, lodges, resorts and other hospitality brands. We help properties win more direct bookings and depend less on online travel agencies (OTAs), through strategy, paid media, content, search and tracking. Founded in 2021, with clients in South Africa and abroad.",
    "",
    "We work inside the systems a property already uses (booking engine, PMS, website, ad accounts) and report in bookings and revenue, not just reach. We don't build websites. Pricing is shared on a discovery call, not published.",
    "",
    "Results we can point to: an 8.5x average return on ad spend; a safari lodge that moved from 10% to over 80% direct bookings; +114% active users for a Seychelles private island.",
    "",
    "## Main pages",
    line("Home", "/"),
    line("Services", "/services", "everything we do for hospitality brands"),
    line("Packages", "/packages", "how the services are combined, with a builder for a custom package"),
    line("Case studies", "/case-studies"),
    line("About", "/about"),
    line("Contact", "/contact", "book a free 30-minute discovery call"),
    "",
    "## Services",
    ...services,
    "",
    "## Case studies",
    ...caseStudies.map((c: { slug: string; title: string }) => line(c.title, `/case-studies/${c.slug}`)),
    "",
    "## Tools",
    line("OTA commission calculator", "/tools/ota-commission-calculator", "what OTA commission costs a property each year; nothing typed is stored or sent"),
    line("Sample monthly report", "/sample-report", "the monthly report every client gets, with illustrative figures"),
    "",
    "## Blog topics",
    ...blogCategories.map((c) => line(c.name, `/blog/category/${c.slug}`, c.metaDescription)),
    "",
    "## Blog posts",
    ...posts.map((p) => line(decode(p.title), p.path, decode(p.excerpt))),
    "",
    "## Optional",
    line("About Aharon Beer, the author", "/about/aharon-beer"),
    line("Privacy policy", "/privacy-policy"),
    line("Terms", "/terms"),
    line("RSS feed", "/feed.xml"),
    line("Sitemap", "/sitemap.xml"),
    "",
  ].join("\n");

  return new Response(body.replace(/—/g, ", "), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=86400" },
  });
}
