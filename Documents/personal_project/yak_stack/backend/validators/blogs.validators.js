import { z } from "zod";

const blogSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    slug: z.string().optional(),
    excerpt: z.string().optional(),
    content: z.string().optional(),
    status: z.string().optional(),
    categories: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),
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

export { blogSchema };
