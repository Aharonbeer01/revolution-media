import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";
import { pageMeta } from "@/lib/page-seo";

export const metadata = pageMeta("/sample-report");

export default function SampleReportPage() {
  const p = page("sample-report");
  return (
    <>
      <JsonLd data={breadcrumbs(["Sample Report", "/sample-report"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
