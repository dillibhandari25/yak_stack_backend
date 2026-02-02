import { z } from "zod";

const serviceSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    slug: z.string().optional(),
    summary: z.string().optional(),
    content: z.string().optional(),
    category: z.string().optional(),
    status: z.string().optional(),
    featured: z.boolean().optional(),
    coverImageUrl: z.string().optional(),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        keywords: z.array(z.string()).optional(),
      })
      .optional(),
  }),
});

const categorySchema = z.object({
  body: z.object({
    name: z.string().min(2),
    description: z.string().optional(),
    slug: z.string().optional(),
  }),
});

export { serviceSchema, categorySchema };
