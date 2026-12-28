import { View } from "@/v2/View";
import { breadcrumbs, JsonLd } from "@/v2/meta";
import { getPosts, blogIndexHtml } from "@/v2/blog";
import { SITE_URL } from "@/lib/constants";
import { pageMeta } from "@/lib/page-seo";

export const revalidate = 3600;

export const metadata = pageMeta("/blog");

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
