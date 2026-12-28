import { MetadataRoute } from "next";
import { sanityClient } from "@/sanity/client";
import { SITEMAP_POSTS_QUERY } from "@/sanity/queries";
import { PAGE_SEO } from "@/lib/page-seo";
import { SITE_URL } from "@/lib/constants";

// Regenerate the sitemap every 6 hours so posts scheduled via a future
// publishedAt appear shortly after their publish date, rather than waiting for
// the next deploy. This also keeps the daily IndexNow GitHub Action (which
// reads sitemap.xml) fed with newly live URLs.
export const revalidate = 21600;

type SitemapPost = { slug: string; publishedAt: string; updatedAt?: string };

// Not promoted from the sitemap.
const LEFT_OUT = new Set(["/revolution-motion"]);

/*
 * Every date here is when the content last changed, never the build time:
 * pages keep theirs in src/lib/page-seo.ts, posts use the "Last updated" date
 * shown on the article. Blog topic pages are noindex, so they are not listed.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // If Sanity cannot be reached this throws, and the last good sitemap stays up.
  const posts: SitemapPost[] = await sanityClient.fetch(SITEMAP_POSTS_QUERY);
  const day = (s: string) => s.slice(0, 10);
  const newest = posts.map((p) => day(p.publishedAt)).sort().pop() ?? "";

  const pages = Object.entries(PAGE_SEO)
    .filter(([path]) => !LEFT_OUT.has(path))
    .map(([path, p]) => ({
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      lastModified: path === "/blog" && newest > p.updated ? newest : p.updated,
    }));

  return [
    ...pages,
    ...posts.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: day(p.updatedAt || p.publishedAt) })),
  ];
}
