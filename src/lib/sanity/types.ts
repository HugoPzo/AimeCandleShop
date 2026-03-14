/**
 * TypeScript interfaces matching Sanity schemas.
 * These types are used throughout the app for type safety.
 */

export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
  alt?: string;
  caption?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
}

export interface SanitySlug {
  _type: "slug";
  current: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type PortableTextBlock = any; // Simplified; use @portabletext/types for full typing

// ===== Document Types =====

export interface Product {
  _id: string;
  name: string;
  slug: SanitySlug;
  description?: PortableTextBlock[];
  images: SanityImage[];
  image?: SanityImage; // Projected first image
  price: number;
  category?: Category;
  waxType?: "soya" | "parafina" | "abeja" | "mixta";
  scent?: string;
  weight?: string;
  burnTime?: string;
  isFeatured: boolean;
  isAvailable: boolean;
  tags?: string[];
}

export interface Category {
  _id: string;
  name: string;
  slug: SanitySlug;
  description?: string;
  image?: SanityImage;
}

export interface Author {
  _id?: string;
  name: string;
  slug?: SanitySlug;
  image?: SanityImage;
  bio?: string;
}

export interface BlogPost {
  _id: string;
  title: string;
  slug: SanitySlug;
  excerpt?: string;
  body?: PortableTextBlock[];
  coverImage?: SanityImage;
  author?: Author;
  categories?: string[];
  publishedAt: string;
  isFeatured: boolean;
}

export interface SiteSettings {
  siteName: string;
  siteDescription?: string;
  logo?: SanityImage;
  socialLinks?: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    whatsapp?: string;
  };
  contactEmail?: string;
  contactPhone?: string;
}
