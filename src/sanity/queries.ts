import { groq } from "next-sanity";
import picks from "@/v2/guide-picks.json";

// Posts merged into a stronger one (next.config.ts redirects them). They stay in
// Sanity but are left out of every list, the sitemap and the feed.
export const notRetired = `!(slug.current in ${JSON.stringify(picks.retired)})`;

export const ALL_POSTS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired}] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category,
    author,
    publishedAt
  }
`;

export const POST_BY_SLUG_QUERY = groq`
  *[_type == "post" && slug.current == $slug && publishedAt <= now() && ${notRetired}][0] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    seoTitle,
    metaDescription,
    body,
    coverImage,
    category,
    author,
    publishedAt,
    updatedAt,
    _updatedAt
  }
`;

export const ALL_POST_SLUGS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired}] { "slug": slug.current }
`;

export const RELATED_POSTS_QUERY = groq`
  *[_type == "post" && slug.current != $slug && publishedAt <= now() && ${notRetired}] | order(publishedAt desc) [0...3] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category,
    publishedAt
  }
`;

export const POSTS_BY_CATEGORY_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired} && category == $category] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    coverImage,
    category,
    author,
    publishedAt
  }
`;

export const SITEMAP_POSTS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired}] {
    "slug": slug.current,
    publishedAt,
    updatedAt
  }
`;

export const FEED_POSTS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired}] | order(publishedAt desc) [0...50] {
    title,
    "slug": slug.current,
    excerpt,
    category,
    author,
    publishedAt,
    _updatedAt
  }
`;

export const POSTS_BY_SLUGS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired} && slug.current in $slugs] {
    title,
    "slug": slug.current,
    excerpt,
    category
  }
`;

// The rebuilt site: every post with what lists and search need, and a word
// count for the reading time.
export const V2_POSTS_QUERY = groq`
  *[_type == "post" && publishedAt <= now() && ${notRetired}] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    excerpt,
    category,
    publishedAt,
    "words": length(string::split(pt::text(body), " "))
  }
`;
