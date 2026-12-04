import { z } from "zod";

const moneyField = (message: string) =>
  z.coerce.number({ invalid_type_error: "Informe um valor" }).min(0, message).max(10000000, "Valor muito alto");

export const eventSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Nome deve ter pelo menos 3 caracteres")
    .max(100, "Nome deve ter no máximo 100 caracteres"),
  description: z.string().trim().max(500, "Descrição deve ter no máximo 500 caracteres"),
  date: z.string().min(1, "Data é obrigatória"),
  pricePerPerson: moneyField("Valor não pode ser negativo"),
  goal: moneyField("Meta não pode ser negativa")
});

export type EventFormInput = z.input<typeof eventSchema>;
export type EventFormData = z.output<typeof eventSchema>;

export const externalParticipantSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome").max(80, "Máximo de 80 caracteres")
});

export type ExternalParticipantFormData = z.output<typeof externalParticipantSchema>;

export const eventTransactionSchema = z.object({
  type: z.enum(["entry", "exit"]),
  title: z.string().trim().min(2, "Descrição deve ter pelo menos 2 caracteres").max(100, "Descrição muito longa"),
  amount: z.coerce
    .number({ invalid_type_error: "Informe um valor" })
    .positive("Valor deve ser positivo")
    .max(1000000, "Valor muito alto"),
  category: z.string().min(1, "Escolha uma categoria"),
  date: z.string().min(1, "Data é obrigatória")
});

export type EventTransactionFormInput = z.input<typeof eventTransactionSchema>;
export type EventTransactionFormData = z.output<typeof eventTransactionSchema>;
