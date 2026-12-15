import type { Metadata } from "next";
import { View } from "@/v2/View";
import { notFoundHtml } from "@/v2/notfound";

// Shown when a rebuilt page calls notFound(), such as a blog post that is not
// published. Addresses that match no route use src/app/global-not-found.tsx.
export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return <View view="notfound" html={notFoundHtml} />;
}
