import { useCallback, useEffect, useMemo, useState } from "react";

import { getAllTransactions, setTransactionCompleted } from "@actions/transactions";
import { getEventSummary } from "@utils/functions/eventSummary";
import { getCashSummary } from "@utils/functions/cashSummary";
import { getAllEvents } from "@actions/events";
import runAction from "@hooks/useAction";
import useAuthStore from "@stores/auth";

import type { UseHomePage } from "./types";
import type { EventRecord } from "@utils/types/models/event";
import type { TransactionRecord, TransactionType } from "@utils/types/models/transaction";

const recentLimit = 6;
const eventsLimit = 3;

const useHomePage = (): UseHomePage => {
  const { canEdit } = useAuthStore();

  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formType, setFormType] = useState<TransactionType>("entry");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<TransactionRecord>();

  const loadData = useCallback(async () => {
    const [transactionsResult, eventsResult] = await Promise.all([getAllTransactions(), getAllEvents()]);
    if ("error" in transactionsResult) setError(transactionsResult.error);
    else if ("error" in eventsResult) setError(eventsResult.error);
    else {
      setError(null);
      setTransactions(transactionsResult);
      setEvents(eventsResult);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const currentMonth = useMemo(() => new Date(), []);
  const summary = useMemo(() => getCashSummary(transactions, currentMonth), [transactions, currentMonth]);
  const recentTransactions = useMemo(() => transactions.slice(0, recentLimit), [transactions]);

  // Eventos mais recentes primeiro, com o resumo de arrecadação de cada um
  const latestEvents = useMemo(
    () =>
      [...events]
        .sort((a, b) => b.data.date.localeCompare(a.data.date))
        .slice(0, eventsLimit)
        .map((record) => ({ record, summary: getEventSummary(record.data) })),
    [events]
  );

  const handleOpenCreate = (type: TransactionType) => {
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
      callback: loadData
    }).catch(() => undefined);
  };

  return {
    isLoading,
    error,
    canEdit: canEdit(),
    currentMonth,
    summary,
    recentTransactions,
    latestEvents,
    isFormOpen,
    formType,
    editing,
    loadData,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleConfirm
  };
};

export default useHomePage;
