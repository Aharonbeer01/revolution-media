import type { Metadata } from "next";
import html from "@/v2/fragments/packages";
import packages from "@/v2/packages.json";
import { View } from "@/v2/View";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: { absolute: "Packages | Revolution Media: Digital Marketing for Hospitality" },
  description:
    "Monthly marketing packages built for hotels, lodges and guest houses. Every package starts with booking tracking, search listings and a live Advantage Pro dashboard.",
  alternates: {
    canonical: "/packages",
  },
};

// The packages as they appear on the page, without prices: quotes come from
// the package builder and the discovery call.
const catalogSchema = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: "Revolution Media marketing packages",
  url: `${SITE_URL}/packages`,
  itemListElement: (packages as [string, string][]).map(([name, description], i) => ({
    "@type": "Offer",
    position: i + 1,
    itemOffered: {
      "@type": "Service",
      name: `${name} package`,
      description,
      provider: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
    },
  })),
};

export default function PackagesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogSchema) }}
      />
      <View view="packages" html={html} />
    </>
  );
}
