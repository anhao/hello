import { z } from "astro/zod";
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";

const label = z.object({ zh: z.string(), en: z.string() });
export const collections = {
  products: defineCollection({
    loader: glob({ base: "./src/content/products", pattern: "*.json" }),
    schema: z.object({
      title: label,
      description: label,
      url: z.union([z.url(), z.object({ zh: z.url(), en: z.url() })]),
      repository: z.url().optional(),
      image: z.union([z.string(), label]),
      imageAlt: label.optional(),
      color: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
      demo: z.url().optional(),
    }),
  }),
  blog: defineCollection({
    loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
    schema: z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      published: z.iso.datetime({ offset: true }),
      product: reference("products").optional(),
      order: z.number(),
    }),
  }),
};
