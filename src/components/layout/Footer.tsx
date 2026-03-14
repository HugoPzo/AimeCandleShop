import Link from "next/link";
import { Flame, Instagram, Facebook, Mail, Phone } from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO, SITE_CONFIG } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-plum text-cream">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-coral/20">
                <Flame className="h-5 w-5 text-coral" />
              </div>
              <span className="font-heading text-2xl font-bold text-cream">
                Aimé
              </span>
            </div>
            <p className="max-w-xs font-body text-sm leading-relaxed text-cream/60">
              {SITE_CONFIG.description}
            </p>

            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-cream/60 transition-all hover:bg-coral/20 hover:text-coral"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-cream/10 text-cream/60 transition-all hover:bg-coral/20 hover:text-coral"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-cream">
              Navegación
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-cream/60 transition-colors hover:text-peach"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 font-heading text-lg font-semibold text-cream">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-2 font-body text-sm text-cream/60 transition-colors hover:text-peach"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex items-center gap-2 font-body text-sm text-cream/60 transition-colors hover:text-peach"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {CONTACT_INFO.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-cream/10 px-6 py-4">
        <p className="text-center font-body text-xs text-cream/40">
          © {currentYear} {SITE_CONFIG.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
