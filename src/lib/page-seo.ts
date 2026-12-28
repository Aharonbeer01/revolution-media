import type { Metadata } from "next";

/*
 * Title tag, meta description and content date for every page that is not in
 * Sanity. Titles are used exactly as written (no brand suffix is added), under
 * 60 characters; descriptions are 140 to 155 characters.
 *
 * `updated` is the day the page's own content last changed. Change it by hand
 * when you edit the page: the sitemap reads it, and it must never be the build
 * time. scripts/check-seo.mjs checks the lengths.
 */
export type PageSeo = { title: string; description: string; updated: string };

export const PAGE_SEO: Record<string, PageSeo> = {
  "/": {
    title: "Hotel Digital Marketing Agency | Revolution Media",
    description:
      "Win more direct bookings and pay less OTA commission. Digital marketing for independent hotels, lodges and guest houses in South Africa and worldwide.",
    updated: "2026-12-28",
  },
  "/about": {
    title: "About Our Hospitality Marketing Agency | Revolution Media",
    description:
      "Meet the Johannesburg agency that works only with travel and hospitality brands, and see how we plan marketing around your seasons and direct bookings.",
    updated: "2026-12-28",
  },
  "/about/aharon-beer": {
    title: "Aharon Beer, Founder of Revolution Media",
    description:
      "Read about Aharon Beer, founder of Revolution Media, and every guide Aharon has written on direct bookings, OTA commission and hotel marketing results.",
    updated: "2026-12-28",
  },
  "/services": {
    title: "Hotel Marketing Services | Revolution Media",
    description:
      "See every hotel marketing service we offer, from booking tracking and AI search to paid ads, SEO, social media and email, built to win direct bookings.",
    updated: "2026-12-16",
  },
  "/services/marketing-strategy": {
    title: "Hotel Marketing Strategy Services | Revolution Media",
    description:
      "Get a marketing plan built on your property's goals, guests, competitors and seasons, so each campaign has a purpose and your budget drives bookings.",
    updated: "2026-12-16",
  },
  "/services/google-ads": {
    title: "Google Ads for Hotels and Lodges | Revolution Media",
    description:
      "Reach travellers while they are searching for a place to stay. We plan and run Google Ads for hotels and lodges that turn searches into direct bookings.",
    updated: "2026-12-16",
  },
  "/services/meta-ads": {
    title: "Meta Ads for Hotels and Lodges | Revolution Media",
    description:
      "Fill quiet periods and stay in front of future guests with Facebook and Instagram ads planned, designed and managed for hotels, lodges and guest houses.",
    updated: "2026-12-16",
  },
  "/services/tiktok-ads": {
    title: "TikTok Ads for Hotels and Lodges | Revolution Media",
    description:
      "Put your property in front of travellers while they are still choosing where to go, with TikTok ads for hotels that feel native and lead to real bookings.",
    updated: "2026-12-16",
  },
  "/services/social-media-management": {
    title: "Hotel Social Media Management | Revolution Media",
    description:
      "Keep your hotel's Instagram, Facebook and TikTok active and on brand. We plan, create and manage your social media so followers become returning guests.",
    updated: "2026-12-16",
  },
  "/services/content-creation": {
    title: "Hotel Content Creation: Photo and Video | Revolution Media",
    description:
      "Show guests what a stay feels like. We produce photos, video and Reels of your rooms, food and surroundings, made for your website, ads and social media.",
    updated: "2026-12-16",
  },
  "/services/photography": {
    title: "Hotel Photography Services | Revolution Media",
    description:
      "Get a library of hotel photography that sells the stay: rooms, food, spaces and experiences, shot by hospitality photographers for every channel you use.",
    updated: "2026-12-16",
  },
  "/services/copywriting": {
    title: "Hotel Copywriting Services | Revolution Media",
    description:
      "Give guests a reason to choose you. We write hotel websites, room descriptions, booking pages, emails and ads in a voice that sounds like your property.",
    updated: "2026-12-16",
  },
  "/services/seo-google-business-profile": {
    title: "Hotel SEO and Google Business Profile | Revolution Media",
    description:
      "Help travellers find you when they search for a place to stay nearby. We improve your hotel's SEO and Google Business Profile to earn direct enquiries.",
    updated: "2026-12-16",
  },
  "/services/ai-search": {
    title: "AI Search Optimisation for Hotels | Revolution Media",
    description:
      "Travellers now ask ChatGPT, Gemini and Claude where to stay. We make sure your property can be found, read and recommended when AI assistants answer.",
    updated: "2026-12-16",
  },
  "/services/booking-tracking": {
    title: "Hotel Booking Tracking and Reporting | Revolution Media",
    description:
      "Know which search, ad or post produced each booking. We connect tracking to your booking engine and show the results live in your own dashboard.",
    updated: "2026-12-16",
  },
  "/services/email-marketing": {
    title: "Hotel Email Marketing Services | Revolution Media",
    description:
      "Bring past guests back without paying commission. We set up hotel email marketing, from automated sequences to seasonal campaigns, that earns repeat stays.",
    updated: "2026-12-16",
  },
  "/case-studies": {
    title: "Hotel Marketing Case Studies | Revolution Media",
    description:
      "See what changed for real properties, including a safari lodge that moved from 10% direct bookings to more than 80%, and exactly how the work was done.",
    updated: "2026-12-16",
  },
  "/case-studies/boutique-safari-lodge": {
    title: "Safari Lodge Case Study: 10% to 80%+ Direct Bookings",
    description:
      "See how a boutique safari lodge that relied on OTAs went from 10% direct bookings to more than 80%, using video content, paid ads and a better website.",
    updated: "2026-12-16",
  },
  "/case-studies/event-furniture-rental": {
    title: "Event Furniture Rental Marketing Case Study",
    description:
      "See how a Gauteng event furniture company doubled its yearly website traffic and won 120+ qualified leads with paid search, live chat and a quote form.",
    updated: "2026-12-16",
  },
  "/case-studies/luxury-private-island": {
    title: "Private Island Marketing Case Study | Revolution Media",
    description:
      "See how a luxury private island in the Seychelles grew active users by 114% and organic traffic by 36% with Meta ads, search content and Google Ads.",
    updated: "2026-12-16",
  },
  "/packages": {
    title: "Hotel Marketing Packages | Revolution Media",
    description:
      "Compare monthly marketing packages for hotels, lodges and guest houses. Each one starts with booking tracking, search listings and a live dashboard.",
    updated: "2026-12-16",
  },
  "/tools/ota-commission-calculator": {
    title: "OTA Commission Calculator for Hotels (Free)",
    description:
      "Work out what Booking.com, Expedia, Agoda, LekkeSlaap and other OTAs cost your property each year, and what you would keep by moving bookings direct.",
    updated: "2026-12-24",
  },
  "/sample-report": {
    title: "Sample Hotel Marketing Report | Revolution Media",
    description:
      "See the monthly report our clients get: direct bookings, revenue, cost per booking by channel and what changes next, using figures for a fictional lodge.",
    updated: "2026-12-16",
  },
  "/contact": {
    title: "Contact Revolution Media | Hotel Marketing Agency",
    description:
      "Book a free 30-minute discovery call about your property. We look at your current marketing, point out the quick wins and tell you what to do first.",
    updated: "2026-12-28",
  },
  "/blog": {
    title: "Hotel Marketing Blog: Practical Guides | Revolution Media",
    description:
      "Find practical hotel marketing guides on direct bookings, OTA commission, Google and Meta ads, social media, booking technology and measuring results.",
    // The sitemap uses the newest post's date when that is later.
    updated: "2026-12-28",
  },
  "/revolution-motion": {
    title: "Hotel Video Production | Revolution Motion",
    description:
      "Show your property at its best with professional hotel video: brand films, social clips and guest-facing content that inspires travellers to book direct.",
    updated: "2026-12-16",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Revolution Media Agency",
    description:
      "Find out what personal information Revolution Media Agency collects through this website, how we use and protect it, and how to have it changed or deleted.",
    updated: "2026-03-26",
  },
  "/terms": {
    title: "Terms of Service | Revolution Media Agency",
    description:
      "Read the terms for using the Revolution Media Agency website, including intellectual property, client work and deliverables, liability and how to reach us.",
    updated: "2026-03-26",
  },
};

/** Title and description for posts written before Sanity had its own fields for them. */
export const POST_SEO: Record<string, { title: string; description: string }> = {
  "best-digital-marketing-agencies-hotels-2026": {
    title: "Best Hotel Marketing Agencies in 2026, Compared",
    description:
      "Compare ten leading hotel marketing agencies for 2026 by specialism and fit, how to weigh up their fees, and the questions to ask before you hire one.",
  },
  "how-to-reduce-ota-commissions": {
    title: "How to Reduce OTA Commissions: 7 Ways and the Real Cost",
    description:
      "See what 15 to 25% OTA commission costs your hotel over a full year, then use seven practical ways to pay less of it without losing your visibility.",
  },
  "ota-dependency-risks-south-african-lodges": {
    title: "OTA Dependency: The Risks for South African Lodges",
    description:
      "Learn what relying on OTAs costs South African lodges, the five biggest risks, what a healthy booking mix looks like and how to start moving guests direct.",
  },
  "direct-booking-strategy-lodges-boutique-hotels": {
    title: "Direct Booking Strategy for Lodges and Boutique Hotels",
    description:
      "Build a direct booking strategy in five parts, from a website that converts to guests who come back, with a 90-day plan for lodges and boutique hotels.",
  },
  "google-ads-campaign-types-hotels": {
    title: "Google Ads Campaign Types for Hotels, Rated",
    description:
      "Know which Google Ads campaign types your hotel should fund, test or skip. All ten explained and rated, with a comparison table and a funding order.",
  },
  "google-ads-for-hotels-guide-2026": {
    title: "Google Ads for Hotels: The Complete 2026 Guide",
    description:
      "Set up Google Ads for your hotel with confidence: the four campaigns that matter, budgets by property size, Google Hotel Ads and local targeting tips.",
  },
  "meta-ads-campaign-types-hotels": {
    title: "Meta Ads for Hotels: Every Campaign Objective Explained",
    description:
      "Pick the right Meta Ads objective for your hotel. All six explained, with the ad formats, images and copy that suit each one, plus a creative cheat sheet.",
  },
  "meta-ads-fill-empty-rooms-off-peak": {
    title: "Meta Ads for Hotels: Fill Empty Rooms in Low Season",
    description:
      "Fill quiet months with Meta ads. The audiences, creative angles, campaign structure and timing that sell off-peak rooms, and the mistakes that waste money.",
  },
  "aeo-for-hotels-ai-recommendations": {
    title: "How to Get Your Hotel Recommended by ChatGPT and Gemini",
    description:
      "Get your hotel onto the shortlist when travellers ask ChatGPT, Gemini or Claude where to stay, with seven practical moves and a 30-day starter plan.",
  },
  "hotel-marketing-beyond-google": {
    title: "Hotel Marketing Beyond Google: Bing, Apple and Clarity",
    description:
      "Find the marketing channels most hotels miss: Bing, Apple Maps, Microsoft Clarity and AI crawlers, ranked by effort and payoff, with a one-hour setup plan.",
  },
  "bing-for-hotels": {
    title: "Bing for Hotels: Claim Your Listing and Reach Copilot",
    description:
      "Claim your hotel's Bing listing, import your Google setup and see where AI cites you. Bing also feeds Copilot, DuckDuckGo and part of ChatGPT search.",
  },
  "apple-maps-for-hotels": {
    title: "Apple Maps for Hotels: Claim and Improve Your Listing",
    description:
      "Claim your hotel on Apple Maps, put the pin on the front door, add your own booking link and use Showcases for offers, all through the new Apple Business.",
  },
  "microsoft-clarity-for-hotels": {
    title: "Microsoft Clarity for Hotels: See Why Guests Leave",
    description:
      "See where guests give up on your hotel website, for free. Set up Microsoft Clarity, handle EU and UK consent, and follow a 30-minute monthly routine.",
  },
  "google-search-console-platform-properties-hotels": {
    title: "Search Console for Instagram and TikTok: Hotel Guide",
    description:
      "See how your hotel's Instagram, TikTok and YouTube posts perform in Google Search. What platform properties are, how to add them and how to use the data.",
  },
  "hotel-digital-marketing-audit": {
    title: "Hotel Digital Marketing Audit: 8 Points to Score",
    description:
      "Score your own hotel marketing in eight categories, out of forty points. The full audit we use, what your total means and which problems to fix first.",
  },
  "measure-hotel-marketing-roi": {
    title: "How to Measure Hotel Marketing ROI, Channel by Channel",
    description:
      "Find out which marketing spend produced which bookings. Set up tracking once, follow the right numbers for each channel and use a one-page dashboard.",
  },
  "hotel-content-creation-drives-bookings": {
    title: "Hotel Content Creation That Drives Bookings, Not Likes",
    description:
      "Turn hotel content into bookings with five content pillars, a monthly workflow you can keep up, and simple ways to make every photo and video bookable.",
  },
  "content-marketing-hotels-attract-guests": {
    title: "Content Marketing for Hotels: Attract Guests Early",
    description:
      "Reach travellers before they start comparing hotels. The four types of website content that work for hotels, a quarterly plan and how to measure results.",
  },
  "social-media-strategy-hotels-beyond-likes": {
    title: "Social Media Strategy for Hotels: Likes to Revenue",
    description:
      "Plan hotel social media around revenue: which platforms to choose, who does the work, how to split the budget and what to do in your first 90 days.",
  },
  "tiktok-marketing-hotels-vs-instagram": {
    title: "TikTok vs Instagram for Hotels: Where to Spend",
    description:
      "Decide where your hotel's social budget should go. How travellers use TikTok and Instagram, how to share video across both, and a 30-day test to run.",
  },
  "phone-filming-kit-hotels-gear-by-budget": {
    title: "Phone Filming Kit for Hotels: Gear by Budget",
    description:
      "Film better hotel videos with the phone you already own. Three kits by budget, from free to under $800, plus the settings and mistakes that matter most.",
  },
  "booking-engine-setup-direct-reservations": {
    title: "Hotel Booking Engine Setup for More Direct Bookings",
    description:
      "Set up a hotel booking engine step by step: the features you need, software worth shortlisting, secure payment gateways and how to avoid overbookings.",
  },
  "best-pms-independent-boutique-hotels": {
    title: "Best PMS for Independent Boutique Hotels: 10 Compared",
    description:
      "Compare ten property management systems for small and boutique hotels, including South African options, and learn what to ask before you sign or switch.",
  },
  "email-marketing-hotels-loyalty-repeat-bookings": {
    title: "Email Marketing for Hotels: Win Repeat Bookings",
    description:
      "Bring guests back without paying commission. Eight automated hotel emails to set up, seasonal campaigns worth sending and four email platforms compared.",
  },
  "festive-season-hotel-marketing-playbook": {
    title: "Festive Season Hotel Marketing: A Month-by-Month Plan",
    description:
      "Fill your December calendar early, direct and at full rate. A month-by-month festive plan for hotels, from August preparation to the last-minute bookings.",
  },
};

export function pageMeta(path: string): Metadata {
  const p = PAGE_SEO[path];
  if (!p) throw new Error(`No SEO entry for ${path} in src/lib/page-seo.ts`);
  return { title: { absolute: p.title }, description: p.description, alternates: { canonical: path } };
}

export function postSeo(post: { slug: string; title: string; excerpt?: string; seoTitle?: string; metaDescription?: string }) {
  const own = POST_SEO[post.slug];
  return {
    title: post.seoTitle || own?.title || post.title,
    description: post.metaDescription || own?.description || post.excerpt || "",
  };
}
