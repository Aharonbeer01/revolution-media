import type { Metadata } from "next";
import { View } from "@/v2/View";
import { page, breadcrumbs, JsonLd } from "@/v2/meta";
import { SITE_URL } from "@/lib/constants";

const PAGE_PATH = "/tools/ota-commission-calculator";

export const metadata: Metadata = {
  title: "Free Hotel OTA Commission Calculator",
  description:
    "Calculate how much your hotel or lodge pays Booking.com, Expedia, Agoda and other OTAs in commission every year, by platform mix and payout delay. A free tool for hospitality operators.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: "Free Hotel OTA Commission Calculator | Revolution Media",
    description:
      "See how much your property hands to third-party booking platforms every year, and what that budget could do reinvested into direct bookings.",
    url: `${SITE_URL}${PAGE_PATH}`,
    type: "website",
  },
};

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hotel OTA Commission Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: `${SITE_URL}${PAGE_PATH}`,
  description:
    "A free calculator that estimates how much a hotel or lodge pays in OTA commission each year, based on rooms, nightly rate, occupancy, platform mix, premium placement and payout terms.",
  featureList: [
    "Display in six currencies",
    "Per-platform booking mix",
    "Premium placement surcharge modelling",
    "Average payout delay and cash-in-pipeline estimate",
    "Direct-booking shift savings scenario",
  ],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  provider: { "@type": "Organization", name: "Revolution Media Agency", url: SITE_URL },
};

export default function OtaCommissionCalculatorPage() {
  const p = page("ota-calculator");
  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={breadcrumbs(["OTA Commission Calculator", PAGE_PATH])} />
      <View view={p.view} html={p.html} />
    </>
  );
}
