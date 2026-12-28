import { SITE_URL, SOCIAL_LINKS } from "./constants";

/*
 * Name, address and contact details, in one place. They must match the Sandler Road
 * Google Business Profile exactly, everywhere they appear: the footers, the
 * contact page and the schema. The two generated fragments
 * (src/v2/fragments/chrome-bottom.ts and contact.ts) carry their own copy.
 */
export const BUSINESS = {
  name: "Revolution Media Agency",
  street: "1 On Sandler Road, Fairmount",
  city: "Johannesburg",
  region: "Gauteng",
  postalCode: "2192",
  country: "South Africa",
  email: "info@revolutionmedia.agency",
  // WhatsApp only: this number does not take ordinary phone calls, so it is
  // never a tel: link or a schema telephone.
  whatsapp: "+27 68 816 1597",
  whatsappHref: "https://wa.me/27688161597",
} as const;

export const AREA_SERVED = [{ "@type": "Country", name: "South Africa" }, "Worldwide"];

/** The author of every article, and the page about them. */
export const AUTHOR = {
  name: "Aharon Beer",
  role: "Founder of Revolution Media Agency",
  path: "/about/aharon-beer",
  photo: "/images/aharon-beer.webp",
  photoAlt: "Aharon Beer, founder of Revolution Media",
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.instagram],
} as const;

export const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}${AUTHOR.path}#person`,
  name: AUTHOR.name,
  jobTitle: "Founder",
  url: `${SITE_URL}${AUTHOR.path}`,
  sameAs: [...AUTHOR.sameAs],
  image: `${SITE_URL}${AUTHOR.photo}`,
};
