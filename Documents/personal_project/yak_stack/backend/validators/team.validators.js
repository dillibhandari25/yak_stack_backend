import { z } from "zod";

const teamSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    role: z.string().optional(),
    bio: z.string().optional(),
    photoUrl: z.string().optional(),
    socialLinks: z.record(z.string()).optional(),
    isActive: z.boolean().optional(),
  }),
});

export { teamSchema };
