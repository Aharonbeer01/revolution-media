import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { View } from "@/v2/View";
import { page, hasPage, describe, faqSchema, breadcrumbs, JsonLd } from "@/v2/meta";
import { getPosts, withGuides } from "@/v2/blog";
import routes from "@/v2/routes.json";
import { SITE_URL } from "@/lib/constants";
import { AREA_SERVED } from "@/lib/business";
import { pageMeta } from "@/lib/page-seo";

// The guides in "Related" come from Sanity; refresh them hourly.
export const revalidate = 3600;

type PageProps = { params: Promise<{ slug: string }> };

const SLUGS = Object.entries(routes as Record<string, string>)
  .filter(([, path]) => path.startsWith("/services/"))
  .map(([key]) => key);

// Unknown slugs get the site-wide 404 page (src/app/global-not-found.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

// Keep the titles and descriptions search engines already know where a
// service existed before the rebuild; new services take theirs from the page.
function info(slug: string) {
  const p = page(slug);
  const old = services.find((s) => s.slug === slug);
  return {
    p,
    title: old?.title ?? p.name,
    description: old?.shortDescription ?? describe(p.sub),
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!hasPage(slug)) return { title: "Service Not Found" };
  return pageMeta(`/services/${slug}`);
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params;
  if (!SLUGS.includes(slug) || !hasPage(slug)) notFound();
  const { p, title, description } = info(slug);
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.name || title,
    description,
    serviceType: p.name || title,
    url: `${SITE_URL}/services/${slug}`,
    areaServed: AREA_SERVED,
    audience: { "@type": "BusinessAudience", audienceType: "Hotels, lodges and hospitality businesses" },
    provider: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
  };
  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={faqSchema(p.faqs)} />
      <JsonLd data={breadcrumbs(["Services", "/services"], [p.name || title, `/services/${slug}`])} />
      <View view={p.view} html={withGuides(p.html, slug, await getPosts())} pageKey={slug} />
    </>
  );
}
