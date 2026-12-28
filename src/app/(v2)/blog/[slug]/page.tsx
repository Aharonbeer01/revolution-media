import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sanityClient } from "@/sanity/client";
import { POST_BY_SLUG_QUERY, ALL_POST_SLUGS_QUERY } from "@/sanity/queries";
import { previewMerge } from "@/lib/merge-preview";
import { urlFor } from "@/sanity/image";
import { View } from "@/v2/View";
import { breadcrumbs, faqSchema, JsonLd } from "@/v2/meta";
import { getPosts, article, postHtml, listItems, toRmaPost } from "@/v2/blog";
import { SITE_URL } from "@/lib/constants";
import { AUTHOR, personSchema } from "@/lib/business";
import { postSeo } from "@/lib/page-seo";

/* eslint-disable @typescript-eslint/no-explicit-any */

// Posts are rebuilt hourly, and a post published after the last deploy is
// rendered on its first visit, so its URL works without a redeploy.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts: any[] = await sanityClient.fetch(ALL_POST_SLUGS_QUERY);
  return posts.map((p) => ({ slug: p.slug }));
}

const getPost = async (slug: string): Promise<any> => previewMerge(await sanityClient.fetch(POST_BY_SLUG_QUERY, { slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Page not found", robots: { index: false } };
  const url = `${SITE_URL}/blog/${slug}`;
  const seo = postSeo(post);
  const ogImage = post.coverImage?.asset ? urlFor(post.coverImage).width(1200).height(630).auto("format").url() : undefined;
  return {
    title: { absolute: seo.title },
    description: seo.description,
    authors: [{ name: AUTHOR.name, url: `${SITE_URL}${AUTHOR.path}` }],
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: seo.description,
      url,
      type: "article",
      publishedTime: post.publishedAt,
      ...(post.updatedAt && { modifiedTime: post.updatedAt }),
      authors: [`${SITE_URL}${AUTHOR.path}`],
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }] }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: seo.description,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  const [all, built] = [await getPosts(), article(post.body)];
  const me = toRmaPost({ ...post, words: built.words });
  const url = `${SITE_URL}/blog/${slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: postSeo(post).description,
    author: personSchema,
    publisher: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    url,
    wordCount: built.words,
    articleSection: post.category,
    ...(post.coverImage?.asset && { image: urlFor(post.coverImage).width(1200).height(630).auto("format").url() }),
  };
  // List posts also describe their list.
  const items = slug === "best-digital-marketing-agencies-hotels-2026" ? listItems(post.body, /best hotel marketing agencies/i) : [];
  const itemList = items.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        // The list is alphabetical, not ranked.
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: items.map((name, i) => ({ "@type": "ListItem", position: i + 1, name })),
      }
    : null;

  return (
    <>
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbs(["Blog", "/blog"], [post.title, `/blog/${slug}`])} />
      <JsonLd data={faqSchema(built.faqs)} />
      <JsonLd data={itemList} />
      <View view="post" pageKey={me.slug} html={postHtml(post, all, built)} />
    </>
  );
}
