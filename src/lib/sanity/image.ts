import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { client } from "./client";

const builder = imageUrlBuilder(client);

/**
 * Generate optimized image URLs from Sanity image references.
 *
 * @example
 * // Basic usage
 * urlFor(product.images[0]).width(400).height(400).url()
 *
 * // With format and quality
 * urlFor(coverImage).width(800).format("webp").quality(80).url()
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
