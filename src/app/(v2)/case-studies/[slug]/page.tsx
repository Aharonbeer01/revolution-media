import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";
import { View } from "@/v2/View";
import { page, hasPage, breadcrumbs, JsonLd } from "@/v2/meta";
import routes from "@/v2/routes.json";
import { SITE_URL } from "@/lib/constants";

type PageProps = { params: Promise<{ slug: string }> };

// Mockup keys are "case-<slug>"; the URL is /case-studies/<slug>.
const SLUGS = Object.entries(routes as Record<string, string>)
  .filter(([, path]) => path.startsWith("/case-studies/"))
  .map(([, path]) => path.split("/").pop() as string);

// Unknown slugs get the site-wide 404 page (src/app/global-not-found.tsx).
export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

function info(slug: string) {
  const p = page(`case-${slug}`);
  const old = caseStudies.find((c) => c.slug === slug);
  const title = old?.title ?? p.h1;
  const description = old
    ? `${old.propertyType} in ${old.location}. See how Revolution Media delivered measurable results for ${old.title.split(":")[0]}.`
    : p.h1;
  return { p, title, description };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!hasPage(`case-${slug}`)) return { title: "Case Study Not Found" };
  const { title, description } = info(slug);
  return { title, description, alternates: { canonical: `/case-studies/${slug}` } };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  if (!SLUGS.includes(slug) || !hasPage(`case-${slug}`)) notFound();
  const { p, title, description } = info(slug);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${SITE_URL}/case-studies/${slug}`,
    author: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
  };
  return (
    <>
      <JsonLd data={article} />
      <JsonLd data={breadcrumbs(["Case Studies", "/case-studies"], [title, `/case-studies/${slug}`])} />
      <View view={p.view} html={p.html} pageKey={`case-${slug}`} />
    </>
  );
}
