import type { CategoryScope, CategorySettings, CategoryType } from "@utils/types/models/category";

export const defaultCategories: CategorySettings = {
  cash: {
    entry: [
      { key: "mensalidades", label: "Mensalidades" },
      { key: "arrecadacao", label: "Arrecadação" },
      { key: "doacoes", label: "Doações" },
      { key: "eventos", label: "Eventos" },
      { key: "vendas", label: "Vendas" }
    ],
    exit: [
      { key: "equipamentos", label: "Equipamentos" },
      { key: "materiais", label: "Materiais" },
      { key: "transporte", label: "Transporte" },
      { key: "manutencao", label: "Manutenção" },
      { key: "eventos", label: "Eventos" }
    ]
  },
  event: {
    entry: [
      { key: "doacoes", label: "Doações" },
      { key: "rifas", label: "Rifas" },
      { key: "vendas", label: "Vendas" },
      { key: "patrocinio", label: "Patrocínio" }
    ],
    exit: [
      { key: "alimentacao", label: "Alimentação" },
      { key: "transporte", label: "Transporte" },
      { key: "materiais", label: "Materiais" },
      { key: "hospedagem", label: "Hospedagem" }
    ]
  }
};

export const categoryScopeOptions: { value: CategoryScope; label: string }[] = [
  { value: "cash", label: "Caixa" },
  { value: "event", label: "Eventos" }
];

export const categoryTypeLabels: Record<CategoryType, string> = {
  entry: "Entradas",
  exit: "Saídas"
};
