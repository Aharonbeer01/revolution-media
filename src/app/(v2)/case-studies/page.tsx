import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real results for hospitality brands. See how Revolution Media drove direct bookings and growth for a safari lodge, a private island and an event rental business.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  const p = page("case-studies");
  return (
    <>
      <JsonLd data={breadcrumbs(["Case Studies", "/case-studies"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
