import { z } from "zod";

const mediaSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    url: z.string().optional(),
    type: z.string().optional(),
    size: z.number().optional(),
    visibility: z.string().optional(),
  }),
});

export { mediaSchema };
