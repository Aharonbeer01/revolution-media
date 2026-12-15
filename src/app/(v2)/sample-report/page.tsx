import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";

export const metadata: Metadata = {
  title: "Sample Monthly Report",
  description:
    "See what clients get every month in Advantage Pro: direct bookings, revenue, cost per booking by channel, and what we are changing next. Illustrative figures for a fictional lodge.",
  alternates: { canonical: "/sample-report" },
};

export default function SampleReportPage() {
  const p = page("sample-report");
  return (
    <>
      <JsonLd data={breadcrumbs(["Sample Report", "/sample-report"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
