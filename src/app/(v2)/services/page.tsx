import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Hospitality marketing services, from booking tracking and AI search to paid ads, social media, content, SEO and email, built to drive direct bookings for independent properties.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const p = page("services");
  return (
    <>
      <JsonLd data={breadcrumbs(["Services", "/services"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
