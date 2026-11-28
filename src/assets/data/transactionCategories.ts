import type { TransactionCategory, TransactionType } from "@utils/types/models/transaction";

export interface CategoryOption {
  value: TransactionCategory;
  label: string;
}

export const transactionCategories: Record<TransactionType, CategoryOption[]> = {
  entry: [
    { value: "mensalidades", label: "Mensalidades" },
    { value: "arrecadacao", label: "Arrecadação" },
    { value: "doacoes", label: "Doações" },
    { value: "eventos", label: "Eventos" },
    { value: "vendas", label: "Vendas" }
  ],
  exit: [
    { value: "equipamentos", label: "Equipamentos" },
    { value: "materiais", label: "Materiais" },
    { value: "transporte", label: "Transporte" },
    { value: "manutencao", label: "Manutenção" },
    { value: "eventos", label: "Eventos" }
  ]
};

export const categoryLabels: Record<TransactionCategory, string> = Object.fromEntries(
  [...transactionCategories.entry, ...transactionCategories.exit].map(({ value, label }) => [value, label])
) as Record<TransactionCategory, string>;
