import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { createEvent, getAllEvents } from "@actions/events";
import { getEventSummary } from "@utils/functions/eventSummary";
import runAction from "@hooks/useAction";
import useAuthStore from "@stores/auth";

import type { UseEventsPage } from "./types";
import type { EventFormData } from "@utils/validations/event";
import type { EventRecord } from "@utils/types/models/event";

const useEventsPage = (): UseEventsPage => {
  const navigate = useNavigate();
  const { canEdit } = useAuthStore();

  const [records, setRecords] = useState<EventRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    const result = await getAllEvents();
    if ("error" in result) setError(result.error);
    else {
      setError(null);
      setRecords(result);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  // Eventos mais recentes primeiro
  const events = useMemo(
    () =>
      [...records]
        .sort((a, b) => b.data.date.localeCompare(a.data.date))
        .map((record) => ({ record, summary: getEventSummary(record.data) })),
    [records]
  );

  const handleOpenForm = () => setIsFormOpen(true);

  const handleCloseForm = () => setIsFormOpen(false);

  const handleOpenEvent = (eventId: string) => navigate(`/events/${eventId}`);

  const handleCreate = async (data: EventFormData) => {
    await runAction({
      action: async () => await createEvent({ ...data, participants: [], transactions: [] }),
      toastMessages: {
        pending: "Criando evento...",
        success: "Evento criado",
        error: "Erro ao criar evento"
      },
      callback: (created: EventRecord) => {
        setIsFormOpen(false);
        if (created?._id) navigate(`/events/${created._id}`);
        else loadEvents();
      }
    }).catch(() => undefined);
  };

  return {
    events,
    isLoading,
    error,
    canEdit: canEdit(),
    isFormOpen,
    handleOpenForm,
    handleCloseForm,
    handleCreate,
    handleOpenEvent
  };
};

export default useEventsPage;
