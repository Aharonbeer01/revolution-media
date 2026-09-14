import type { Metadata } from "next";
import { CTABanner } from "@/components/sections/CTABanner";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";
import { Button } from "@/components/ui/Button";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { CustomPackageBuilder } from "./CustomPackageBuilder";

export const metadata: Metadata = {
  title: "Packages | Revolution Media: Digital Marketing for Hospitality",
  description:
    "Choose a foundation package and build the rest around your property. Tailored marketing support for lodges, boutique hotels, and unique stays.",
  alternates: {
    canonical: "/packages",
  },
};

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const foundations = [
  {
    name: "Visibility",
    summary: "Build awareness and attract the right guests.",
    deliverables: [
      "Strategic content creation",
      "Social media management",
      "Photo and video direction",
      "Optimised listings and profiles",
      "Monthly performance reporting",
      "Ongoing support and recommendations",
    ],
  },
  {
    name: "Boost",
    summary: "Go further with expanded support across more channels.",
    deliverables: [
      "All Visibility deliverables",
      "Paid campaign management",
      "Email marketing support",
      "Additional content creation",
      "Guest journey optimisation",
      "Monthly performance reporting",
      "Ongoing support and recommendations",
    ],
  },
];

const steps = [
  {
    n: "1",
    title: "Choose a foundation",
    body: "Start with either Visibility or Boost as your base.",
  },
  {
    n: "2",
    title: "Add services",
    body: "Select additional services based on your goals and your property's needs.",
  },
  {
    n: "3",
    title: "Send your brief",
    body: "Tell us about your property and what you are looking to achieve, and we will get back to you with a tailored proposal.",
  },
];

const faqItems: FaqItem[] = [
  {
    question: "Do you publish pricing?",
    answer:
      "No, and deliberately so. Every lodge, boutique hotel and unique stay differs in size, market, season and what it already has in place, so a published number would be wrong for almost everyone who read it. We build a proposal around your property, your goals and the scope you actually need, and we put the figure in front of you before any work begins.",
  },
  {
    question: "Which properties do you work with?",
    answer:
      "Independent hospitality: lodges, boutique hotels, guesthouses and unique stays, from a handful of rooms to multi-property groups. Our work is hospitality only, which is why the strategies are built around occupancy, seasonality and direct bookings rather than generic marketing.",
  },
  {
    question: "Can I add services to a package?",
    answer:
      "Yes, that is exactly what the builder above is for. Start from a foundation, then add the organic, paid, content production or one-time services your property needs. Packages can also be adjusted as your season or strategy changes.",
  },
  {
    question: "How do I get started?",
    answer:
      "Build your package above and send the brief, or message us on WhatsApp with the same details. We will review your property and come back within two business days with a tailored proposal. If you would rather talk it through first, book a discovery call.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/* ------------------------------------------------------------------ */
/*  COMPONENTS                                                         */
/* ------------------------------------------------------------------ */

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="mt-0.5 h-4 w-4 flex-shrink-0 text-gold"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  PAGE                                                               */
/* ------------------------------------------------------------------ */

export default function PackagesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="bg-midnight py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">
                Packages
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-soft-white sm:text-5xl lg:text-6xl">
                Support built around your property.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft-white/70">
                Every lodge, boutique hotel and unique stay is different. That is
                why we do not publish pricing. We create tailored proposals based
                on your goals, property and the services that will make the
                biggest impact.
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Our Packages */}
      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <FadeIn>
            <h2 className="text-3xl font-bold text-midnight sm:text-4xl">
              Our Packages
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-midnight/70">
              Choose the foundation that fits your goals. Each package includes a
              focused set of deliverables, with the flexibility to add extra
              services in the next section.
            </p>
          </FadeIn>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {foundations.map((pkg, index) => (
              <FadeIn key={pkg.name} delay={index * 0.1}>
                <div className="flex h-full flex-col rounded-lg bg-midnight p-8">
                  <h3 className="text-2xl font-bold text-soft-white">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-soft-white/70">
                    {pkg.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    className="mt-5 block h-[2px] w-12 bg-gold"
                  />
                  <p className="mt-5 text-sm font-semibold text-soft-white">
                    Key deliverables include:
                  </p>
                  <ul className="mt-4 flex-1 space-y-3">
                    {pkg.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-soft-white/80"
                      >
                        <CheckIcon />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="#build-your-own-package"
                    variant="primary"
                    className="mt-8 w-full"
                  >
                    Enquire about {pkg.name}
                  </Button>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Build Your Own Package */}
      <section
        id="build-your-own-package"
        className="scroll-mt-24 bg-soft-white py-16 sm:py-20"
      >
        <Container>
          <FadeIn>
            <h2 className="text-3xl font-bold text-midnight sm:text-4xl">
              Build Your Own Package
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-midnight/70">
              Need something more tailored? You can combine our foundation
              packages with additional services to create the right support for
              your property.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {steps.map((s) => (
                <div key={s.n} className="flex gap-4">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gold text-base font-bold text-midnight">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-midnight">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-midnight/60">
                      {s.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mt-12">
              <CustomPackageBuilder />
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-midnight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <div className="mt-8">
              <FaqAccordion items={faqItems} />
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <CTABanner
        variant="gold"
        title="Ready to Get Started?"
        subtitle="Book a free discovery call and let's find the right package for your property."
      />
    </>
  );
}
