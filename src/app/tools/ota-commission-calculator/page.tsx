import type { Metadata } from "next";
import Link from "next/link";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { OtaSavingsCalculator } from "@/components/sections/OtaSavingsCalculator";
import { SITE_URL } from "@/lib/constants";

const PAGE_PATH = "/tools/ota-commission-calculator";

export const metadata: Metadata = {
  title: {
    absolute:
      "OTA Commission Calculator for Hotels and Lodges | Revolution Media",
  },
  description:
    "See what OTA commissions really cost your property each year, and what you could keep by growing direct bookings. Free calculator for lodges and hotels.",
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title:
      "OTA Commission Calculator for Hotels and Lodges | Revolution Media",
    description:
      "See what OTA commissions really cost your property each year, and what you could keep by growing direct bookings. Free calculator for lodges and hotels.",
    url: `${SITE_URL}${PAGE_PATH}`,
    type: "website",
  },
};

const faqs: FaqItem[] = [
  {
    question: "What is an OTA commission?",
    answer:
      "It is the percentage an online travel agency such as Booking.com, Expedia or Agoda takes from every reservation it sends you. For most independent properties it sits between 15% and 25% of the room rate, deducted before the money reaches your account.",
  },
  {
    question: "How accurate is this calculator?",
    answer:
      "It is an estimate based on the figures you enter, and it covers room revenue only. It does not include extras such as food and beverage, spa or activities, and it assumes a single blended commission rate rather than a different rate per platform.",
  },
  {
    question: "Can I use this for my lodge or boutique hotel?",
    answer:
      "Yes. It is built for independent lodges, boutique hotels and unique stays of any size. Enter your own room count, average daily rate and occupancy, and switch the currency between ZAR and USD to suit your market.",
  },
  {
    question: "How can I reduce my OTA commissions?",
    answer:
      "By building direct demand: a booking engine that converts, rate parity you control, content that sells the property, and campaigns that reach guests before the OTAs do. We cover the full approach in our guide.",
    link: {
      label: "How to reduce OTA commissions",
      href: "/blog/how-to-reduce-ota-commissions",
    },
  },
];

export default function OtaCommissionCalculatorPage() {
  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "OTA Commission Calculator for Hotels and Lodges",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}${PAGE_PATH}`,
    description:
      "A free calculator that estimates how much a hotel or lodge pays in OTA commission each year, based on rooms, average daily rate, occupancy and commission rate, with an advanced model for platform mix, regional rates and payout timing.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider: {
      "@type": "Organization",
      name: "Revolution Media Agency",
      url: SITE_URL,
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.link ? `${faq.answer} ${faq.link.label}.` : faq.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "OTA Commission Calculator",
        item: `${SITE_URL}${PAGE_PATH}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className="bg-midnight py-14 sm:py-20">
        <Container>
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">
                OTA Commission Calculator
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-soft-white sm:text-5xl">
                See what you could save by taking back control
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft-white/70">
                Find out how much you could keep in your pocket by reducing your
                reliance on OTAs. Built for lodges, boutique hotels and unique
                stays.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Calculator */}
      <section className="bg-soft-white py-12 sm:py-16">
        <Container>
          <OtaSavingsCalculator />
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-soft-white pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-midnight sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </Container>
      </section>

      {/* Internal links */}
      <section className="bg-cream py-14 sm:py-16">
        <Container>
          <div className="mx-auto max-w-3xl">
            <p className="leading-relaxed text-midnight/75">
              Seeing the annual figure is the easy part. Bringing it down is the
              work, and it starts with understanding where the leakage comes
              from and what a healthier channel mix looks like. Our guide on{" "}
              <Link
                href="/blog/how-to-reduce-ota-commissions"
                className="font-medium text-gold underline underline-offset-2 hover:text-gold-deep"
              >
                how to reduce OTA commissions
              </Link>{" "}
              covers the levers in order of impact, and{" "}
              <Link
                href="/blog/ota-dependency-risks-south-african-lodges"
                className="font-medium text-gold underline underline-offset-2 hover:text-gold-deep"
              >
                the risks of OTA dependency for lodges
              </Link>{" "}
              explains what it costs a property beyond the commission line.
            </p>
          </div>
        </Container>
      </section>

      <CTABanner
        variant="dark"
        title="Turn That Commission Into Direct Bookings"
        subtitle="Book a discovery call and we'll show you how to reinvest OTA spend into a direct-booking engine for your property."
      />
    </>
  );
}
