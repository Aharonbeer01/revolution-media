import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, faqSchema, breadcrumbs, JsonLd } from "@/v2/meta";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute discovery call with Revolution Media to discuss your property's marketing goals and how we can help drive more direct bookings.",
  alternates: { canonical: "/contact" },
};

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
