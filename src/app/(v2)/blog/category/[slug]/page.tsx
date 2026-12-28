import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { View } from "@/v2/View";
import { breadcrumbs, JsonLd } from "@/v2/meta";
import { getPosts, categoryHtml, catLabel } from "@/v2/blog";
import { blogCategories, getCategoryBySlug } from "@/lib/blog-categories";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategoryBySlug((await params).slug);
  if (!category) return {};
  const url = `${SITE_URL}/blog/category/${category.slug}`;
  const title = `${category.name} for Hotels`;
  return {
    title: { absolute: title },
    description: category.metaDescription,
    alternates: { canonical: url },
    // Live for visitors and still passing links, but kept out of search: these
    // lists compete with the posts they point at.
    robots: { index: false, follow: true },
    openGraph: { title, description: category.metaDescription, url, type: "website" },
  };
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug((await params).slug);
  if (!category) notFound();
  const all = await getPosts();
  const posts = all.filter((p) => p.cat === catLabel(category.name));
  const url = `${SITE_URL}/blog/category/${category.slug}`;
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${category.name} for Hotels`,
    description: category.metaDescription,
    url,
    isPartOf: { "@type": "Blog", name: "Revolution Media Blog", url: `${SITE_URL}/blog` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${p.path}`, name: p.title })),
    },
  };
  return (
    <>
      <JsonLd data={collection} />
      <JsonLd data={breadcrumbs(["Blog", "/blog"], [category.name, `/blog/category/${category.slug}`])} />
      <View view="blog-category" pageKey="blog-category" html={categoryHtml(category, posts)} />
    </>
  );
}
