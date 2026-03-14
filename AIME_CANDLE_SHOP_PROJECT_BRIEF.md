# 🕯️ AIME CANDLE SHOP — Project Brief & Master Prompt

## Instrucción de Uso
> Copia y pega este documento al inicio de cada nueva conversación con Claude para mantener
> contexto completo del proyecto. Actualiza la sección "Estado Actual" conforme avances.

---

## 1. Contexto del Proyecto

**Nombre:** Aime Candle Shop  
**Tipo:** Sitio web de emprendimiento de velas artesanales → futura tienda e-commerce  
**Propósito:** Exponer y vender velas artesanales de distintos tipos de cera (soya, parafina, abeja, etc.), educar al público sobre técnicas y materiales, y construir marca.

**Público objetivo:** Personas interesadas en decoración, aromaterapia, regalos artesanales, y amantes de productos hechos a mano. Rango amplio, pero con énfasis en estética visual y experiencia premium.

**Tono de marca:** Cálido, artesanal, elegante pero accesible. Aesthetic, orgánico, acogedor. Piensa en la sensación de encender una vela en una tarde tranquila.

---

## 2. Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| **Framework** | Next.js 15+ (App Router) | SSR/SSG/ISR, React Server Components, API Routes para futuro e-commerce |
| **Lenguaje** | TypeScript | Type safety, mejor DX, autocompletado |
| **Estilos** | Tailwind CSS 4+ | Utility-first, configuración de paleta custom, rapid prototyping |
| **Animaciones** | Framer Motion | Animaciones declarativas en React, page transitions, scroll animations |
| **CMS** | Sanity v3 | Headless CMS, GROQ queries, image CDN con transformaciones, studio customizable |
| **Deploy** | Vercel | Integración nativa con Next.js, preview deploys, edge functions, analytics |
| **Tipografía** | Google Fonts (seleccionar en Fase 2) | Sugerencias: display → Playfair Display / Cormorant Garamond; body → Lora / Source Sans 3 |
| **Iconos** | Lucide React | Consistente, tree-shakeable, integración limpia con React |
| **Linting** | ESLint + Prettier | Código consistente y limpio |
| **Package Manager** | pnpm | Rápido, eficiente en disco |

---

## 3. Paleta de Colores

```
Cream (fondo principal):     #f7f3d5  → bg-cream / color-cream
Peach (acentos suaves):      #ffdabf  → bg-peach / color-peach
Coral (CTAs, highlights):    #fa9b9b  → bg-coral / color-coral
Rose (hover, estados):       #e88087  → bg-rose / color-rose
Plum (texto, headers):       #635063  → bg-plum / color-plum
```

**Reglas de uso de color:**
- `cream` (#f7f3d5): Fondo principal del sitio, cards, secciones claras
- `peach` (#ffdabf): Fondos secundarios, badges, bordes suaves, secciones alternas
- `coral` (#fa9b9b): Botones primarios, links activos, iconos destacados
- `rose` (#e88087): Hover states, gradientes con coral, acentos de énfasis
- `plum` (#635063): Texto principal, headings, footer, navbar, elementos ancla

**Gradientes sugeridos:**
- Hero/CTA: `linear-gradient(135deg, #fa9b9b, #e88087)` (coral → rose)
- Secciones suaves: `linear-gradient(180deg, #f7f3d5, #ffdabf)` (cream → peach)
- Dark sections: `linear-gradient(135deg, #635063, #e88087)` (plum → rose)

---

## 4. Arquitectura del Proyecto

```
aime-candle-shop/
├── src/
│   ├── app/                        ← Next.js App Router
│   │   ├── layout.tsx              ← Layout raíz (Nav + Footer + Fonts)
│   │   ├── page.tsx                ← Landing / Home
│   │   ├── (shop)/                 ← Route group: catálogo
│   │   │   ├── catalogo/
│   │   │   │   ├── page.tsx        ← Grid de productos con filtros
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx    ← Detalle de producto individual
│   │   ├── blog/
│   │   │   ├── page.tsx            ← Listado de posts
│   │   │   └── [slug]/
│   │   │       └── page.tsx        ← Post individual
│   │   ├── nosotros/
│   │   │   └── page.tsx            ← Historia / Sobre nosotros
│   │   └── contacto/
│   │       └── page.tsx            ← Contacto + redes sociales
│   │
│   ├── components/
│   │   ├── ui/                     ← Primitivos (Button, Card, Badge, Input)
│   │   ├── layout/                 ← Navbar, Footer, MobileMenu
│   │   ├── home/                   ← Hero, FeaturedProducts, Categories
│   │   ├── product/                ← ProductCard, ProductGallery, Filters
│   │   └── blog/                   ← BlogCard, BlogList, TableOfContents
│   │
│   ├── lib/
│   │   ├── sanity/
│   │   │   ├── client.ts           ← Sanity client config
│   │   │   ├── queries.ts          ← GROQ queries centralizadas
│   │   │   ├── image.ts            ← Helper de URLs de imagen
│   │   │   └── types.ts            ← Tipos TypeScript de schemas
│   │   ├── utils.ts                ← Utilidades generales (cn, formatPrice)
│   │   └── constants.ts            ← Constantes del sitio
│   │
│   └── styles/
│       └── globals.css             ← Tailwind directives + custom properties
│
├── sanity/                         ← Sanity Studio (embebido o separado)
│   ├── schemas/
│   │   ├── product.ts              ← Schema: velas/productos
│   │   ├── category.ts             ← Schema: categorías (tipo de cera, aroma, etc.)
│   │   ├── blogPost.ts             ← Schema: artículos del blog
│   │   ├── author.ts               ← Schema: autor
│   │   └── siteSettings.ts         ← Schema: config global (nombre, redes, etc.)
│   ├── sanity.config.ts
│   └── sanity.cli.ts
│
├── public/
│   ├── fonts/                      ← Fonts locales (si aplica)
│   └── images/                     ← Assets estáticos (logo, og-image)
│
├── tailwind.config.ts              ← Paleta custom + extensiones
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## 5. Schemas de Sanity (Modelos de Datos)

### Product (Vela)
```
- name: string (required)
- slug: slug (auto-generated from name)
- description: block content (rich text)
- images: array of image (con alt text)
- price: number (para futuro e-commerce)
- category: reference → Category
- waxType: string (soya | parafina | abeja | mixta)
- scent: string
- weight: string (ej: "250g")
- burnTime: string (ej: "40-50 horas")
- isFeatured: boolean
- isAvailable: boolean
- tags: array of string
```

### Category
```
- name: string
- slug: slug
- description: text
- image: image
```

### Blog Post
```
- title: string
- slug: slug
- excerpt: text
- body: block content (rich text con imágenes)
- coverImage: image
- author: reference → Author
- categories: array of string (técnicas, tipos de cera, cuidados, etc.)
- publishedAt: datetime
- isFeatured: boolean
```

### Site Settings (Singleton)
```
- siteName: string
- siteDescription: text
- logo: image
- socialLinks: object { instagram, facebook, tiktok, whatsapp }
- contactEmail: string
- contactPhone: string
```

---

## 6. Roadmap por Fases

### ✅ Fase 1 — Fundación (Semanas 1-2)
- [ ] Init proyecto Next.js + TypeScript + Tailwind
- [ ] Configurar paleta custom en Tailwind
- [ ] Setup Sanity Studio + schemas
- [ ] Conectar Sanity client con Next.js
- [ ] Deploy inicial en Vercel
- [ ] Layout base (Navbar + Footer)

### 🔲 Fase 2 — Landing + Catálogo (Semanas 3-4)
- [ ] Hero section con animaciones (Framer Motion)
- [ ] Sección de categorías de velas
- [ ] Grid de productos destacados
- [ ] Página de catálogo con filtros
- [ ] Página de detalle de producto con galería
- [ ] Página "Nosotros"
- [ ] Tipografías definitivas

### 🔲 Fase 3 — Blog + SEO (Semanas 5-6)
- [ ] Sistema de blog con Sanity
- [ ] Categorías y tags de blog
- [ ] SEO: metadata dinámica, OG images, sitemap.xml
- [ ] Portable Text renderer customizado
- [ ] Página de contacto

### 🔲 Fase 4 — Polish + Performance (Semana 7)
- [ ] Animaciones y micro-interacciones
- [ ] Responsive design audit
- [ ] Lighthouse optimization (90+ all categories)
- [ ] Analytics (Vercel Analytics / Plausible)
- [ ] Favicon, manifest, PWA basics

### 🔲 Fase 5 — E-commerce (Futuro)
- [ ] Carrito de compras
- [ ] Checkout con Stripe / Shopify Storefront API
- [ ] Gestión de inventario
- [ ] Emails transaccionales
- [ ] Sistema de reviews

---

## 7. Principios de Diseño

1. **Product-first**: Las velas son las protagonistas. Cada decisión de diseño debe hacer que los productos luzcan espectaculares.
2. **Whitespace generoso**: Dejar respirar el contenido. El cream (#f7f3d5) como lienzo.
3. **Tipografía con personalidad**: Serif elegante para headings, sans-serif limpia para body.
4. **Animaciones sutiles pero memorables**: Fade-ins suaves, parallax sutil en hero, hover effects en cards.
5. **Fotografía como diseño**: Las imágenes de producto deben ser tratadas como elementos de diseño, no como relleno.
6. **Mobile-first**: Diseñar primero para móvil, luego escalar.
7. **Consistencia**: Usar la paleta de colores de forma disciplinada. No improvisar tonos.

---

## 8. Estado Actual

**Fase activa:** Fase 1 — Fundación  
**Último avance:** Project Brief creado  
**Próximo paso:** Inicializar proyecto Next.js + Tailwind + Sanity  
**Bloqueadores:** Ninguno

---

## 9. Prompt de Continuación

> Cuando inicies una nueva conversación, usa este prompt:
>
> *"Soy un estudiante de Ingeniería en Computación trabajando en Aime Candle Shop.
> Actúa como Arquitecto de Software Senior y Mentor de Ingeniería.
> [Pega este documento completo]
> Continuemos con [fase/tarea específica]."*

---

*Documento creado: Marzo 2026*  
*Última actualización: Marzo 2026*
