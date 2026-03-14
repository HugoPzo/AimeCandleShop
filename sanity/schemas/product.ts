import { defineField, defineType } from "sanity";

export const product = defineType({
  name: "product",
  title: "Producto (Vela)",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nombre",
      type: "string",
      validation: (rule) => rule.required().min(2).max(100),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "images",
      title: "Imágenes",
      type: "array",
      of: [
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
          ],
        },
      ],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "price",
      title: "Precio (MXN)",
      type: "number",
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: "category",
      title: "Categoría",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({
      name: "waxType",
      title: "Tipo de Cera",
      type: "string",
      options: {
        list: [
          { title: "Soya", value: "soya" },
          { title: "Parafina", value: "parafina" },
          { title: "Abeja", value: "abeja" },
          { title: "Mixta", value: "mixta" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "scent",
      title: "Aroma",
      type: "string",
    }),
    defineField({
      name: "weight",
      title: "Peso",
      type: "string",
      description: 'Ej: "250g"',
    }),
    defineField({
      name: "burnTime",
      title: "Tiempo de Quemado",
      type: "string",
      description: 'Ej: "40-50 horas"',
    }),
    defineField({
      name: "isFeatured",
      title: "¿Destacado?",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "isAvailable",
      title: "¿Disponible?",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "waxType",
      media: "images.0",
    },
  },
});
