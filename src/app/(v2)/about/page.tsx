import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";

export const metadata: Metadata = {
  title: "About",
  description:
    "The Revolution Media story: how a passion for hospitality and frustration with generic agencies led us to build a marketing partner made exclusively for hotels, resorts, and travel brands.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const p = page("about");
  return (
    <>
      <JsonLd data={breadcrumbs(["About", "/about"])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
