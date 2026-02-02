import { z } from "zod";

const leadSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    company: z.string().optional(),
    phone: z.string().optional(),
    message: z.string().optional(),
    serviceInterest: z.string().optional(),
    status: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export { leadSchema };
