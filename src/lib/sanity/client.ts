import { createClient } from "next-sanity";

/**
 * Sanity client configuration.
 *
 * ⚠️  Replace 'your-project-id' with your actual Sanity project ID.
 *     You can also use environment variables:
 *     NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
 */

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "7mfeu19r";
export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-03-01";

/**
 * Main Sanity client for server-side data fetching.
 * Uses CDN for faster reads in production.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === "production",
});
