import { View } from "@/v2/View";
import { page, faqSchema, breadcrumbs, JsonLd } from "@/v2/meta";
import { pageMeta } from "@/lib/page-seo";

export const metadata = pageMeta("/contact");

export default function ContactPage() {
  const p = page("contact");
  return (
    <>
      <JsonLd data={faqSchema(p.faqs)} />
      <JsonLd data={breadcrumbs(["Contact", "/contact"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
