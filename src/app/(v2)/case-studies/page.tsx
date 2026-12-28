import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";
import { pageMeta } from "@/lib/page-seo";

export const metadata = pageMeta("/case-studies");

export default function CaseStudiesPage() {
  const p = page("case-studies");
  return (
    <>
      <JsonLd data={breadcrumbs(["Case Studies", "/case-studies"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
