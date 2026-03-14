import { groq } from "next-sanity";

// ===== Products =====

/** Get all available products */
export const ALL_PRODUCTS_QUERY = groq`
  *[_type == "product" && isAvailable == true] | order(_createdAt desc) {
    _id,
    name,
    slug,
    "image": images[0],
    price,
    waxType,
    scent,
    isFeatured,
    category->{name, slug}
  }
`;

/** Get featured products */
export const FEATURED_PRODUCTS_QUERY = groq`
  *[_type == "product" && isFeatured == true && isAvailable == true] | order(_createdAt desc) [0...6] {
    _id,
    name,
    slug,
    "image": images[0],
    price,
    waxType,
    scent,
    category->{name, slug}
  }
`;

/** Get a single product by slug */
export const PRODUCT_BY_SLUG_QUERY = groq`
  *[_type == "product" && slug.current == $slug][0] {
    _id,
    name,
    slug,
    description,
    images,
    price,
    waxType,
    scent,
    weight,
    burnTime,
    isFeatured,
    isAvailable,
    tags,
    category->{name, slug, description}
  }
`;

// ===== Categories =====

/** Get all categories */
export const ALL_CATEGORIES_QUERY = groq`
  *[_type == "category"] | order(name asc) {
    _id,
    name,
    slug,
    description,
    image
  }
`;

// ===== Blog Posts =====

/** Get all published blog posts */
export const ALL_BLOG_POSTS_QUERY = groq`
  *[_type == "blogPost"] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    coverImage,
    publishedAt,
    isFeatured,
    categories,
    author->{name, image}
  }
`;

/** Get a single blog post by slug */
export const BLOG_POST_BY_SLUG_QUERY = groq`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    body,
    coverImage,
    publishedAt,
    isFeatured,
    categories,
    author->{name, slug, image, bio}
  }
`;

// ===== Site Settings =====

/** Get site settings (singleton) */
export const SITE_SETTINGS_QUERY = groq`
  *[_type == "siteSettings"][0] {
    siteName,
    siteDescription,
    logo,
    socialLinks,
    contactEmail,
    contactPhone
  }
`;
