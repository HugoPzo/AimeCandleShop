import { defineField, defineType } from "sanity";

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog Post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required().min(5).max(150),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Extracto",
      type: "text",
      rows: 3,
      description: "Breve resumen del artículo para listados y SEO.",
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "body",
      title: "Contenido",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            {
              name: "alt",
              title: "Texto alternativo",
              type: "string",
              validation: (rule) => rule.required(),
            },
            {
              name: "caption",
              title: "Pie de imagen",
              type: "string",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "coverImage",
      title: "Imagen de Portada",
      type: "image",
      options: { hotspot: true },
      fields: [
        {
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          validation: (rule) => rule.required(),
        },
      ],
    }),
    defineField({
      name: "author",
      title: "Autor",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "categories",
      title: "Categorías del Blog",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Técnicas", value: "tecnicas" },
          { title: "Tipos de Cera", value: "tipos-de-cera" },
          { title: "Cuidados", value: "cuidados" },
          { title: "Aromas", value: "aromas" },
          { title: "Decoración", value: "decoracion" },
          { title: "Noticias", value: "noticias" },
        ],
      },
    }),
    defineField({
      name: "publishedAt",
      title: "Fecha de Publicación",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "isFeatured",
      title: "¿Destacado?",
      type: "boolean",
      initialValue: false,
    }),
  ],
  orderings: [
    {
      title: "Fecha de Publicación (Recientes)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "publishedAt",
      media: "coverImage",
    },
  },
});
