import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // One 404 page for the whole site while it has two root layouts
    // (app/(classic) and app/(v2)); see src/app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // The referral programme came off this site in December 2026. Existing
      // ambassadors sign in on the client portal.
      { source: "/referral-program", destination: "/contact", permanent: true },
      { source: "/ambassador", destination: "/contact", permanent: true },
      { source: "/ambassador/:path*", destination: "/contact", permanent: true },
      {
        // Retired page: permanently redirect the old URL to the services list
        // so old links and stale search results never hit a 404.
        source: "/services/web-design-development",
        destination: "/services",
        permanent: true,
      },
      {
        // Older duplicate. Points straight at the merged post, so there is no chain.
        source: "/blog/google-ads-for-hotels-complete-guide",
        destination: "/blog/google-ads-campaign-types-hotels",
        permanent: true,
      },
      // Merged into the stronger post on the same topic (SEO Phase 3).
      {
        source: "/blog/ota-dependency-risks-south-african-lodges",
        destination: "/blog/how-to-reduce-ota-commissions",
        permanent: true,
      },
      {
        source: "/blog/google-ads-for-hotels-guide-2026",
        destination: "/blog/google-ads-campaign-types-hotels",
        permanent: true,
      },
      {
        source: "/blog/meta-ads-fill-empty-rooms-off-peak",
        destination: "/blog/meta-ads-campaign-types-hotels",
        permanent: true,
      },
      // Legacy seed posts, each roughly 650 to 800 words with no tables and no
      // FAQ section, superseded by a modern pillar on the same topic. Google
      // refused to index all three. Consolidate rather than rewrite.
      {
        source: "/blog/5-ways-to-reduce-ota-dependency",
        destination: "/blog/how-to-reduce-ota-commissions",
        permanent: true,
      },
      {
        source: "/blog/why-your-hotel-needs-tiktok",
        destination: "/blog/tiktok-marketing-hotels-vs-instagram",
        permanent: true,
      },
      {
        // Its sections were on-page SEO, local SEO and Google Business Profile,
        // content strategy and technical SEO, so the closest modern successor is
        // the answer-engine guide, which covers the same "how do we get found"
        // question as search has evolved. The direct booking pillar was the
        // alternative but covers booking engine and rate strategy instead.
        source: "/blog/hotel-seo-rank-higher-direct-bookings",
        destination: "/blog/aeo-for-hotels-ai-recommendations",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/((?!studio).*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
