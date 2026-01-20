import { z } from "zod";

export const userStatusSchema = z.enum(["pending", "active", "blocked"]);

export const bulkStatusUpdateBodySchema = z.object({
  updates: z
    .array(
      z.object({
        id: z.coerce.number().int().positive(),
        status: userStatusSchema,
      }),
    )
    .min(1)
    .max(500),
});

export type BulkStatusUpdateBody = z.infer<typeof bulkStatusUpdateBodySchema>;
