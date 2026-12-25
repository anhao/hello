import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";

const label = z.object({ zh: z.string(), en: z.string() });
export const collections = {
  products: defineCollection({
    loader: glob({ base: "./src/content/products", pattern: "*.json" }),
    schema: z.object({
      title: label,
      description: label,
      url: z.url(),
      image: z.string(),
      color: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
      demo: z.url().optional(),
    }),
  }),
  blog: defineCollection({
    loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
    schema: z.object({ title: z.string(), description: z.string(), order: z.number() }),
  }),
};
