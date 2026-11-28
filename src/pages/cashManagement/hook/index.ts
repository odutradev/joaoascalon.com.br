import { useCallback, useEffect, useMemo, useState } from "react";

import { getAllTransactions, setTransactionCompleted } from "@actions/transactions";
import { categoryLabels } from "@assets/data/transactionCategories";
import { formatDayLabel, isSameMonth, normalizeSearch, toDateInputValue } from "@utils/functions/format";
import { getCashSummary } from "@utils/functions/cashSummary";
import runAction from "@hooks/useAction";
import useAuthStore from "@stores/auth";

import type { ChangeEvent } from "react";
import type { CashFilter, TransactionGroup, UseCashManagementPage } from "./types";
import type { TransactionRecord, TransactionType } from "@utils/types/models/transaction";

const matchesFilter = (record: TransactionRecord, filter: CashFilter) => {
  if (filter === "all") return true;
  if (filter === "pending") return !record.data.completed;
  return record.data.type === filter;
};

// Agrupa por dia mantendo a ordem (já vem da mais recente para a mais antiga)
const groupByDay = (records: TransactionRecord[]): TransactionGroup[] =>
  records.reduce<TransactionGroup[]>((groups, record) => {
    const key = toDateInputValue(record.data.createdAt);
    const last = groups[groups.length - 1];
    if (last?.key === key) last.records.push(record);
    else groups.push({ key, label: formatDayLabel(record.data.createdAt), records: [record] });
    return groups;
  }, []);

const useCashManagementPage = (): UseCashManagementPage => {
  const { canEdit } = useAuthStore();

  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [month, setMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [filter, setFilter] = useState<CashFilter>("all");
  const [search, setSearch] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formType, setFormType] = useState<TransactionType>("entry");
  const [editing, setEditing] = useState<TransactionRecord>();

  const loadTransactions = useCallback(async () => {
    const result = await getAllTransactions();
    if ("error" in result) setError(result.error);
    else {
      setError(null);
      setTransactions(result);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [loadTransactions]);

  const summary = useMemo(() => getCashSummary(transactions, month), [transactions, month]);

  const monthTransactions = useMemo(
    () => transactions.filter((record) => isSameMonth(record.data.createdAt, month)),
    [transactions, month]
  );

  const groups = useMemo(() => {
    const term = normalizeSearch(search);
    const visible = monthTransactions.filter(
      (record) =>
        matchesFilter(record, filter) &&
        (!term ||
          normalizeSearch(record.data.title).includes(term) ||
          normalizeSearch(categoryLabels[record.data.category] ?? "").includes(term))
    );
    return groupByDay(visible);
  }, [monthTransactions, filter, search]);

  const counts: Record<CashFilter, number> = useMemo(
    () => ({
      all: monthTransactions.length,
      entry: monthTransactions.filter((record) => record.data.type === "entry").length,
      exit: monthTransactions.filter((record) => record.data.type === "exit").length,
      pending: monthTransactions.filter((record) => !record.data.completed).length
    }),
    [monthTransactions]
  );

  const handleChangeMonth = (offset: number) =>
    setMonth((previous) => new Date(previous.getFullYear(), previous.getMonth() + offset, 1));

  const handleFilter = (_: unknown, value: CashFilter | null) => value && setFilter(value);

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value);

  const handleOpenCreate = (type: TransactionType = "entry") => {
    setEditing(undefined);
    setFormType(type);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (record: TransactionRecord) => {
    setEditing(record);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => setIsFormOpen(false);

  const handleConfirm = (record: TransactionRecord) => {
    runAction({
      action: async () => await setTransactionCompleted(record, true),
      toastMessages: { pending: "Confirmando...", success: "Confirmado", error: "Erro ao confirmar" },
      callback: loadTransactions
    }).catch(() => undefined);
  };

  return {
    isLoading,
    error,
    canEdit: canEdit(),
    month,
    summary,
    filter,
    counts,
    search,
    groups,
    isFormOpen,
    formType,
    editing,
    loadTransactions,
    handleChangeMonth,
    handleFilter,
    handleSearch,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleConfirm
  };
};

export default useCashManagementPage;
