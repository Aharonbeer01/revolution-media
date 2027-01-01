import { View } from "@/v2/View";
import { breadcrumbs, JsonLd } from "@/v2/meta";
import { getPosts, authorHtml } from "@/v2/blog";
import { AUTHOR, personSchema } from "@/lib/business";
import { pageMeta } from "@/lib/page-seo";
import { SITE_URL } from "@/lib/constants";

export const revalidate = 3600;

export const metadata = { ...pageMeta(AUTHOR.path), authors: [{ name: AUTHOR.name }] };

export default async function AuthorPage() {
  const posts = await getPosts();
  const profile = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${AUTHOR.path}`,
    mainEntity: { ...personSchema, worksFor: { "@id": `${SITE_URL}/#organization` } },
  };
  return (
    <>
      <JsonLd data={profile} />
      <JsonLd data={breadcrumbs(["About", "/about"], [AUTHOR.name, AUTHOR.path])} />
      <View view="author" pageKey="author" html={authorHtml(posts)} />
    </>
  );
}
