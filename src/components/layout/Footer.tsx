import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { blogCategories } from "@/lib/blog-categories";
import { SOCIAL_LINKS } from "@/lib/constants";
import { BUSINESS } from "@/lib/business";
import { PreferredSourceButton } from "@/components/seo/PreferredSourceButton";
import { EmailLink } from "@/components/ui/EmailOff";

const blogTopicLinks = blogCategories.map((c) => ({
  label: c.name,
  href: `/blog/category/${c.slug}`,
}));

const serviceLinks = [
  { label: "Marketing Strategy", href: "/services/marketing-strategy" },
  { label: "Google Ads", href: "/services/google-ads" },
  { label: "Meta Ads", href: "/services/meta-ads" },
  { label: "TikTok Ads", href: "/services/tiktok-ads" },
  { label: "Social Media", href: "/services/social-media-management" },
  { label: "Content Creation", href: "/services/content-creation" },
  { label: "Photography", href: "/services/photography" },
  { label: "Copywriting", href: "/services/copywriting" },
  { label: "SEO", href: "/services/seo-google-business-profile" },
  { label: "Email Marketing", href: "/services/email-marketing" },
];

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Packages", href: "/packages" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-midnight text-soft-white">
      <Container className="py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/logo/r-monogram-180.png"
                alt="Revolution Media"
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <span className="text-lg font-bold text-soft-white">Revolution Media</span>
            </Link>
            <p className="mt-4 text-sm text-soft-white/60">
              Digital marketing built exclusively for travel &amp; hospitality.
              More guests. Fewer commissions.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft-white/50 transition-colors hover:text-gold"
                aria-label="Instagram"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft-white/50 transition-colors hover:text-gold"
                aria-label="LinkedIn"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft-white/50 transition-colors hover:text-gold"
                aria-label="Facebook"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-soft-white/50 transition-colors hover:text-gold"
                aria-label="TikTok"
              >
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>

            {/* Google Preferred Sources. Clear space above so it does not
                compete with the brand-gold call-to-action elements. The
                noscript deeplink is the fallback for JavaScript-disabled
                users and is automatically hidden once JS renders the button. */}
            <PreferredSourceButton className="mt-8" />
            <noscript>
              <a
                href="https://www.google.com/preferences/source?q=revolutionmedia.agency"
                className="mt-3 inline-block text-sm text-soft-white/60 underline transition-colors hover:text-gold"
              >
                Add as Preferred Source
              </a>
            </noscript>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-gold">
              Services
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-soft-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-gold">
              Company
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-soft-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Blog Topics Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-gold">
              Blog Topics
            </h3>
            <ul className="space-y-2">
              {blogTopicLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-soft-white/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.1em] text-gold">
              Get in Touch
            </h3>
            <p className="text-sm text-soft-white/60">
              <EmailLink email={BUSINESS.email} className="hover:text-gold" />
            </p>
            <p className="mt-1 text-sm text-soft-white/60">
              WhatsApp call:{" "}
              <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{BUSINESS.whatsapp}</a>
            </p>
            <p className="mt-1 text-sm text-soft-white/60">
              WhatsApp:{" "}
              <a href={BUSINESS.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-gold">{BUSINESS.whatsapp}</a>
            </p>
            <address className="mt-4 text-sm not-italic text-soft-white/60">
              {BUSINESS.name}
              <br />
              {BUSINESS.street}
              <br />
              {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
              <br />
              {BUSINESS.country}
            </address>
            <div className="mt-6">
              <Link
                href="/contact"
                className="inline-flex items-center rounded bg-gold px-5 py-2.5 text-sm font-semibold text-midnight transition-colors hover:bg-gold-deep"
              >
                Book a Discovery Call
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-soft-white/10 pt-8 text-xs text-soft-white/40">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p>&copy; {new Date().getFullYear()} Revolution Media Agency. All rights reserved.</p>
            <div className="flex gap-4">
              <Link href="/privacy-policy" className="transition-colors hover:text-gold">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition-colors hover:text-gold">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
