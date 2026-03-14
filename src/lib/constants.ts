/**
 * Site-wide configuration and constants.
 */

export const SITE_CONFIG = {
  name: "Aime Candle Shop",
  description:
    "Velas artesanales hechas con amor. Descubre nuestra colección de velas de soya, parafina y abeja con aromas únicos.",
  url: "https://aimecandleshop.com",
  locale: "es_MX",
} as const;

/**
 * Navigation links used in Navbar and Mobile Menu.
 */
export const NAV_LINKS = [
  { label: "Inicio", href: "/" },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "/contacto" },
] as const;

/**
 * Social media links.
 * Update these with the real URLs once available.
 */
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/aimecandleshop",
  facebook: "https://facebook.com/aimecandleshop",
  tiktok: "https://tiktok.com/@aimecandleshop",
  whatsapp: "https://wa.me/521XXXXXXXXXX",
} as const;

/**
 * Contact information.
 */
export const CONTACT_INFO = {
  email: "hola@aimecandleshop.com",
  phone: "+52 1 XXX XXX XXXX",
} as const;
