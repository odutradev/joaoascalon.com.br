import { isSameMonth } from "@utils/functions/format";

import type { CashSummary, TransactionRecord } from "@utils/types/models/transaction";

const sum = (records: TransactionRecord[]) => records.reduce((total, record) => total + record.data.amount, 0);

// Resumo do caixa geral: o mês considera só o que foi confirmado; pendentes aparecem à parte
export const getCashSummary = (transactions: TransactionRecord[], month: Date): CashSummary => {
  const confirmed = transactions.filter(({ data }) => data.completed);
  const monthRecords = transactions.filter(({ data }) => isSameMonth(data.createdAt, month));
  const monthConfirmed = monthRecords.filter(({ data }) => data.completed);
  const monthPending = monthRecords.filter(({ data }) => !data.completed);

  const entries = sum(monthConfirmed.filter(({ data }) => data.type === "entry"));
  const exits = sum(monthConfirmed.filter(({ data }) => data.type === "exit"));

  return {
    entries,
    exits,
    balance: entries - exits,
    pendingEntries: sum(monthPending.filter(({ data }) => data.type === "entry")),
    pendingExits: sum(monthPending.filter(({ data }) => data.type === "exit")),
    pendingCount: monthPending.length,
    totalBalance:
      sum(confirmed.filter(({ data }) => data.type === "entry")) - sum(confirmed.filter(({ data }) => data.type === "exit"))
  };
};
