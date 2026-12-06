import { z } from "zod";

export const goalSchema = z.object({
  languageId: z.coerce.number().int().positive("Select a language"),
  targetMinutes: z.coerce
    .number()
    .int()
    .min(1, "Target must be at least 1 minute"),
});

export type GoalFormData = z.infer<typeof goalSchema>;
