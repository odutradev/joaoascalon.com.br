import type { KvRecord } from "@utils/types/action";

export type TransactionType = "entry" | "exit";

export type EntryCategory = "mensalidades" | "arrecadacao" | "doacoes" | "eventos" | "vendas";

export type ExitCategory = "equipamentos" | "transporte" | "manutencao" | "materiais" | "eventos";

export type TransactionCategory = EntryCategory | ExitCategory;

export interface Transaction {
  type: TransactionType;
  title: string;
  amount: number;
  category: TransactionCategory;
  completed: boolean;
  createdAt: string;
  confirmationDate?: string;
  dueDate?: string;
  description?: string;
}

export type TransactionRecord = KvRecord<Transaction>;

export interface CashSummary {
  entries: number;
  exits: number;
  balance: number;
  pendingEntries: number;
  pendingExits: number;
  pendingCount: number;
  totalBalance: number;
}
