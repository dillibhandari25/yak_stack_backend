import { z } from "zod";

const companyProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    logoUrl: z.string().optional(),
    tagline: z.string().optional(),
    about: z.string().optional(),
    mission: z.string().optional(),
    vision: z.string().optional(),
    contact: z
      .object({
        email: z.string().email().optional(),
        phone: z.string().optional(),
        address: z.string().optional(),
      })
      .optional(),
    socialLinks: z.record(z.string()).optional(),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        keywords: z.array(z.string()).optional(),
      })
      .optional(),
  }),
});

export { companyProfileSchema };
