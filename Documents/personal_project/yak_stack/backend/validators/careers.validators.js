import { z } from "zod";

const jobSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    location: z.string().optional(),
    type: z.string().optional(),
    description: z.string().optional(),
    responsibilities: z.array(z.string()).optional(),
    requirements: z.array(z.string()).optional(),
    status: z.string().optional(),
    department: z.string().optional(),
  }),
});

const applicationSchema = z.object({
  body: z.object({
    job: z.string().min(2),
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    phone: z.string().optional(),
    resumeUrl: z.string().optional(),
    status: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export { jobSchema, applicationSchema };
