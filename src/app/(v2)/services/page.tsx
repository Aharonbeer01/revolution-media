import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";
import { pageMeta } from "@/lib/page-seo";

export const metadata = pageMeta("/services");

export default function ServicesPage() {
  const p = page("services");
  return (
    <>
      <JsonLd data={breadcrumbs(["Services", "/services"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
