import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { GoogleTagManagerNoScript, AhrefsAnalytics } from "@/components/analytics/GoogleAnalytics";
import { DeferredTags } from "@/components/analytics/DeferredTags";
import { PreferredSourceScript } from "@/components/seo/PreferredSourceButton";
import { SITE_URL, SOCIAL_LINKS } from "@/lib/constants";
import { AREA_SERVED, AUTHOR, BUSINESS } from "@/lib/business";

/*
 * Shared by both root layouts: the classic pages in app/(classic) and the
 * rebuilt pages in app/(v2). Analytics, fonts and the site-wide schema live
 * here so the two can never drift apart while the rebuild is in progress.
 */

export const dmSans = DM_Sans({
  subsets: ["latin"],
  // Variable font with the optical-size axis: the rebuilt pages use weights
  // from 300 to 700 and rely on opsz for large headings.
  axes: ["opsz"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Revolution Media Agency | Digital Marketing for Hotels & Hospitality",
    template: "%s | Revolution Media Agency",
  },
  description:
    "Drive direct bookings and reduce OTA commissions. Revolution Media is a specialist digital marketing agency for travel & hospitality brands worldwide.",
  keywords: [
    "hospitality marketing",
    "hotel marketing",
    "direct bookings",
    "OTA commissions",
    "digital marketing agency",
    "travel marketing",
  ],
  authors: [{ name: "Revolution Media Agency" }],
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [
        { url: "/feed.xml", title: "Revolution Media Blog Feed" },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "Revolution Media Agency",
    url: SITE_URL,
    title: "Revolution Media Agency | Digital Marketing for Hotels & Hospitality",
    description:
      "Drive direct bookings and reduce OTA commissions. Revolution Media is a specialist digital marketing agency for travel & hospitality brands worldwide.",
  },
};

export function RootHeadTags() {
  return (
    <>
        {/* Google tag (gtag.js) */}
        {/* gtag.js itself loads with the other tags (DeferredTags); the
            calls below queue in dataLayer until it arrives. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-0E82RYW396');`,
          }}
        />
        {/* Warm up the connection to Google Tag Manager / Analytics so the
            deferred analytics scripts load faster once they fire. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://analytics.ahrefs.com" />
        <link rel="dns-prefetch" href="https://analytics.ahrefs.com" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        {/* Warm up the connection for the Google Preferred Sources library
            (loaded once, site-wide, via PreferredSourceScript below). */}
        <link rel="preconnect" href="https://news.google.com" />
        <link rel="dns-prefetch" href="https://news.google.com" />
    </>
  );
}

export function RootBodyTags() {
  return (
    <>
        <DeferredTags />
        <GoogleTagManagerNoScript />
        <AhrefsAnalytics />
        <PreferredSourceScript />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${SITE_URL}/#organization`,
              name: "Revolution Media Agency",
              description:
                "Specialist digital marketing agency for travel and hospitality businesses. We drive direct bookings and reduce OTA dependency.",
              url: SITE_URL,
              logo: `${SITE_URL}/v2/rma-icon-gold.png`,
              email: BUSINESS.email,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "customer service",
                name: "WhatsApp",
                url: BUSINESS.whatsappHref,
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: BUSINESS.street,
                addressLocality: BUSINESS.city,
                addressRegion: BUSINESS.region,
                postalCode: BUSINESS.postalCode,
                addressCountry: "ZA",
              },
              sameAs: Object.values(SOCIAL_LINKS),
              founder: { "@type": "Person", "@id": `${SITE_URL}${AUTHOR.path}#person`, name: AUTHOR.name },
              areaServed: AREA_SERVED,
              serviceType: [
                "Digital Marketing",
                "Google Ads Management",
                "Social Media Marketing",
                "SEO",
                "Content Creation",
                "Hotel Marketing",
              ],
              knowsAbout: [
                {
                  "@type": "Thing",
                  name: "Online travel agency",
                  sameAs: "https://en.wikipedia.org/wiki/Online_travel_agency",
                },
                {
                  "@type": "Thing",
                  name: "Search engine optimization",
                  sameAs: "https://en.wikipedia.org/wiki/Search_engine_optimization",
                },
                {
                  "@type": "Thing",
                  name: "Pay-per-click",
                  sameAs: "https://en.wikipedia.org/wiki/Pay-per-click",
                },
                {
                  "@type": "Thing",
                  name: "Revenue management",
                  sameAs: "https://en.wikipedia.org/wiki/Revenue_management",
                },
                "Hospitality digital marketing",
                "Hotel direct bookings",
                "OTA commission reduction",
                "Travel and tourism marketing",
              ],
            }),
          }}
        />
    </>
  );
}
