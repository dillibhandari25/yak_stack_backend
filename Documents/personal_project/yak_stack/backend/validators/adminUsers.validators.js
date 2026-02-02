import { z } from "zod";

const createAdminSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    role: z.string().min(2),
    status: z.string().optional(),
    password: z.string().min(6),
  }),
});

const updateAdminSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    email: z.string().email().optional(),
    role: z.string().min(2).optional(),
    status: z.string().optional(),
  }),
});

export { createAdminSchema, updateAdminSchema };
