import { MetadataRoute } from "next";
import { sanityClient } from "@/sanity/client";
import { SITEMAP_POSTS_QUERY } from "@/sanity/queries";
import { caseStudies } from "@/lib/case-studies";
import routes from "@/v2/routes.json";
import { blogCategories } from "@/lib/blog-categories";

/* eslint-disable @typescript-eslint/no-explicit-any */

const BASE_URL = "https://revolutionmedia.agency";

// Regenerate the sitemap every 6 hours so posts scheduled via a future
// publishedAt appear shortly after their publish date, rather than waiting for
// the next deploy. This also keeps the daily IndexNow GitHub Action (which
// reads sitemap.xml) fed with newly live URLs.
export const revalidate = 21600;

// Fallback slugs in case Sanity is unreachable
const fallbackBlogSlugs: string[] = [
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/services`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/case-studies`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE_URL}/packages`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/tools/ota-commission-calculator`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/sample-report`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/referral-program`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];

  // Every service page the rebuilt site serves, including services added in
  // the rebuild.
  const serviceSlugs = Object.values(routes as Record<string, string>).filter((p) => p.startsWith("/services/"));
  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const caseStudyPages: MetadataRoute.Sitemap = caseStudies.map((cs) => ({
    url: `${BASE_URL}/case-studies/${cs.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = blogCategories.map((c) => ({
    url: `${BASE_URL}/blog/category/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // Fetch blog posts from Sanity; fall back to hardcoded slugs
  let blogPages: MetadataRoute.Sitemap;
  try {
    const sanityPosts: any[] = await sanityClient.fetch(SITEMAP_POSTS_QUERY);
    if (sanityPosts.length > 0) {
      blogPages = sanityPosts.map((p: any) => ({
        url: `${BASE_URL}/blog/${p.slug}`,
        // Prefer the editorial "Last updated" date when a post has one; then
        // the document's last-edited time, so other content edits still
        // refresh lastmod; then the original publish date.
        lastModified: p.updatedAt
          ? new Date(p.updatedAt)
          : p._updatedAt
            ? new Date(p._updatedAt)
            : p.publishedAt
            ? new Date(p.publishedAt)
            : new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    } else {
      blogPages = fallbackBlogSlugs.map((slug) => ({
        url: `${BASE_URL}/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }));
    }
  } catch {
    blogPages = fallbackBlogSlugs.map((slug) => ({
      url: `${BASE_URL}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  }

  return [
    ...staticPages,
    ...servicePages,
    ...caseStudyPages,
    ...categoryPages,
    ...blogPages,
  ];
}
