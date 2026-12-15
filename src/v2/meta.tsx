import pages from "./pages.json";
import fragments from "./fragments";
import { SITE_URL } from "@/lib/constants";

export type PageMeta = {
  name: string;
  view: string;
  path: string;
  h1: string;
  sub: string;
  faqs: [string, string][];
};

const PAGES = pages as unknown as Record<string, PageMeta>;

export function page(key: string): PageMeta & { html: string } {
  const p = PAGES[key];
  const html = fragments[key];
  if (!p || !html) throw new Error(`No rebuilt page for "${key}"`);
  return { ...p, html };
}

export function hasPage(key: string) {
  return key in PAGES && key in fragments;
}

/** Shorten copy to a meta description: whole sentences, at most about 160 characters. */
export function describe(text: string, max = 160) {
  if (text.length <= max) return text;
  const parts = text.split(/(?<=[.?!])\s+/);
  let out = "";
  for (const s of parts) {
    if ((out + " " + s).trim().length > max) break;
    out = (out + " " + s).trim();
  }
  return out || text.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}

export function faqSchema(faqs: [string, string][]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbs(...trail: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path === "/" ? "" : path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
