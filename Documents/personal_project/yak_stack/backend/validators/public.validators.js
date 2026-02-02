import { z } from "zod";

const contactSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    company: z.string().optional(),
    phone: z.string().optional(),
    message: z.string().optional(),
    serviceInterest: z.string().optional(),
  }),
});

const newsletterSchema = z.object({
  body: z.object({
    email: z.string().email(),
  }),
});

const publicApplicationSchema = z.object({
  body: z.object({
    job: z.string().min(2),
    name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().optional(),
    resumeUrl: z.string().optional(),
  }),
});

export { contactSchema, newsletterSchema, publicApplicationSchema };
