import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";
import { pageMeta } from "@/lib/page-seo";

export const metadata = pageMeta("/about");

export default function AboutPage() {
  const p = page("about");
  return (
    <>
      <JsonLd data={breadcrumbs(["About", "/about"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
