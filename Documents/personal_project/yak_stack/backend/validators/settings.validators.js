import { z } from "zod";

const settingsSchema = z.object({
  body: z.object({
    supportEmail: z.string().email().optional(),
    slaHours: z.string().optional(),
    smtpHost: z.string().optional(),
    smtpUser: z.string().optional(),
    maintenanceMode: z.boolean().optional(),
    featureFlags: z
      .object({
        betaFeatures: z.boolean().optional(),
        autoBackups: z.boolean().optional(),
      })
      .optional(),
  }),
});

export { settingsSchema };
