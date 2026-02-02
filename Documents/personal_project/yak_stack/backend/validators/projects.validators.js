import { z } from "zod";

const projectSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    slug: z.string().optional(),
    summary: z.string().optional(),
    description: z.string().optional(),
    category: z.string().optional(),
    technologies: z.array(z.string()).optional(),
    clientName: z.string().optional(),
    testimonial: z.string().optional(),
    isVisible: z.boolean().optional(),
    mediaGallery: z.array(z.string()).optional(),
  }),
});

export { projectSchema };
