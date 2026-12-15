import type { Metadata } from "next";
import { View } from "@/v2/View";
import { breadcrumbs, JsonLd } from "@/v2/meta";
import { getPosts, blogIndexHtml } from "@/v2/blog";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Hospitality marketing insights, strategies, and industry knowledge to help your property compete and drive more direct bookings.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();
  const blog = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Revolution Media Blog",
    url: `${SITE_URL}/blog`,
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}${p.path}` })),
  };
  return (
    <>
      <JsonLd data={blog} />
      <JsonLd data={breadcrumbs(["Blog", "/blog"])} />
      <View view="blog" pageKey="blog" html={blogIndexHtml(posts)} />
    </>
  );
}
