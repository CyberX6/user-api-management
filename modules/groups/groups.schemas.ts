import { z } from "zod";

export const removeUserParamsSchema = z.object({
  groupId: z.coerce.number().int().positive(),
  userId: z.coerce.number().int().positive(),
});

export type RemoveUserParams = z.infer<typeof removeUserParamsSchema>;
