import { useCallback, useEffect, useMemo, useState } from "react";

import { getAllTransactions } from "@actions/transactions";
import { getEventSummary } from "@utils/functions/eventSummary";
import { getCashSummary } from "@utils/functions/cashSummary";
import { getAllEvents } from "@actions/events";
import useAuthStore from "@stores/auth";

import type { UseHomePage } from "./types";
import type { EventRecord } from "@utils/types/models/event";
import type { TransactionRecord } from "@utils/types/models/transaction";

const recentLimit = 6;
const eventsLimit = 3;

const useHomePage = (): UseHomePage => {
  const { canEdit } = useAuthStore();

  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  const latestEvents = useMemo(
    () =>
      [...events]
        .sort((a, b) => b.data.date.localeCompare(a.data.date))
        .slice(0, eventsLimit)
        .map((record) => ({ record, summary: getEventSummary(record.data) })),
    [events]
  );

  return {
    isLoading,
    error,
    canEdit: canEdit(),
    currentMonth,
    summary,
    recentTransactions,
    latestEvents,
    loadData
  };
};

export default useHomePage;
