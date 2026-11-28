import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["entry", "exit"]),
  title: z.string().trim().min(2, "Descreva a movimentação").max(100, "Máximo de 100 caracteres"),
  amount: z.coerce
    .number({ invalid_type_error: "Informe o valor" })
    .positive("Informe um valor maior que zero")
    .max(1000000, "Valor muito alto"),
  category: z.enum(["mensalidades", "arrecadacao", "doacoes", "eventos", "vendas", "equipamentos", "transporte", "manutencao", "materiais"]),
  date: z.string().min(1, "Informe a data"),
  completed: z.boolean(),
  dueDate: z.string(),
  description: z.string().trim().max(500, "Máximo de 500 caracteres")
});

export type TransactionFormInput = z.input<typeof transactionSchema>;
export type TransactionFormData = z.output<typeof transactionSchema>;
