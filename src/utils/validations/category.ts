import { z } from "zod";

export const categorySchema = z.object({
  label: z.string().trim().min(2, "Mínimo de 2 caracteres").max(40, "Máximo de 40 caracteres")
});

export type CategoryFormData = z.output<typeof categorySchema>;
