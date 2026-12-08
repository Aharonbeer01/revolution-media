import { createClient } from "next-sanity";
import { projectId, dataset, apiVersion } from "./env";

// Local preview of unpublished drafts. Only honoured under `next dev`, so it
// can never affect a production build even if the variable is set there.
const previewDrafts =
  process.env.NODE_ENV === "development" &&
  process.env.SANITY_PREVIEW_DRAFTS === "1" &&
  !!process.env.SANITY_API_READ_TOKEN;

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: !previewDrafts,
  ...(previewDrafts && {
    token: process.env.SANITY_API_READ_TOKEN,
    perspective: "drafts" as const,
  }),
});
