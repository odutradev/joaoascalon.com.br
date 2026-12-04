import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { participantStatusLabels, participantStatusOptions } from "@assets/data/participantStatus";
import { deleteEvent, getEventById, updateEvent } from "@actions/events";
import { buildCsv, downloadFile, slugify } from "@utils/functions/download";
import { getEventSummary } from "@utils/functions/eventSummary";
import { formatDate } from "@utils/functions/format";
import { formatCpf } from "@utils/functions/cpf";
import { getAllMembers } from "@actions/members";
import useEventDetailsStore from "./store";
import runAction from "@hooks/useAction";
import useAuthStore from "@stores/auth";

import type { ExportMode, ParticipantRow, UseEventDetailsPage } from "./types";
import type { EventFormData, EventTransactionFormData } from "@utils/validations/event";
import type { ParticipantStatus, ScoutEvent } from "@utils/types/models/event";
import type { ToastMessages } from "@hooks/useAction/types";

const csvHeader = ["Nome", "CPF", "Data de nascimento", "Registro escoteiro", "Situação"];

const toCsvRow = (row: ParticipantRow): string[] => [
  row.name,
  row.member?.data.cpf ? formatCpf(row.member.data.cpf) : "",
  row.member?.data.birthDate ? formatDate(row.member.data.birthDate) : "",
  row.member?.data.scoutRegistration ?? "",
  participantStatusLabels[row.status]
];

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

const useEventDetailsPage = (): UseEventDetailsPage => {
  const navigate = useNavigate();
  const { canEdit } = useAuthStore();
  const { event, members, isLoading, error, setEvent, setMembers, setLoading, setError } = useEventDetailsStore();

  const loadEvent = useCallback(
    async (eventId: string) => {
      setLoading(true);
      const [eventResult, membersResult] = await Promise.all([getEventById(eventId), getAllMembers()]);
      if ("error" in eventResult) setError(eventResult.error);
      else if ("error" in membersResult) setError(membersResult.error);
      else {
        setError(null);
        setEvent(eventResult);
        setMembers(membersResult);
      }
      setLoading(false);
    },
    [setEvent, setMembers, setLoading, setError]
  );

  const summary = useMemo(() => (event ? getEventSummary(event.data) : null), [event]);

  const participantRows = useMemo<ParticipantRow[]>(() => {
    if (!event) return [];
    const membersById = new Map(members.map((member) => [member.id, member]));
    return event.data.participants
      .map((participant) => {
        const member = membersById.get(participant.memberId);
        return {
          ...participant,
          member,
          isExternal: !!participant.externalName,
          name: member?.data.name ?? participant.externalName ?? "Cadastro removido"
        };
      })
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [event, members]);

  const availableMembers = useMemo(() => {
    const participantIds = new Set(event?.data.participants.map((participant) => participant.memberId));
    return members
      .filter((member) => !participantIds.has(member.id))
      .sort((a, b) => a.data.name.localeCompare(b.data.name, "pt-BR"));
  }, [event, members]);

  const saveEvent = async (buildNext: (current: ScoutEvent) => ScoutEvent, toastMessages: Partial<ToastMessages>) => {
    const current = useEventDetailsStore.getState().event;
    if (!current) return;
    const next = buildNext(current.data);
    setEvent({ ...current, data: next });
    await runAction({
      action: async () => await updateEvent(current.id, next),
      toastMessages
    }).catch(() => loadEvent(current.id));
  };

  const handleUpdateInfo = async (data: EventFormData) => {
    await saveEvent((current) => ({ ...current, ...data }), {
      pending: "Salvando evento...",
      success: "Evento atualizado",
      error: "Erro ao salvar evento"
    });
  };

  const handleDeleteEvent = () => {
    if (!event) return;
    const eventId = event.id;
    runAction({
      action: async () => await deleteEvent(eventId),
      toastMessages: { pending: "Excluindo evento...", success: "Evento excluído", error: "Erro ao excluir evento" },
      callback: () => navigate("/events")
    }).catch(() => undefined);
  };

  const handleAddParticipants = async (memberIds: string[]) => {
    if (memberIds.length === 0) return;
    await saveEvent(
      (current) => ({
        ...current,
        participants: [
          ...current.participants,
          ...memberIds
            .filter((memberId) => !current.participants.some((participant) => participant.memberId === memberId))
            .map((memberId) => ({ memberId, status: "pending" as const }))
        ]
      }),
      {
        pending: "Adicionando participantes...",
        success: memberIds.length === 1 ? "Participante adicionado" : `${memberIds.length} participantes adicionados`,
        error: "Erro ao adicionar participantes"
      }
    );
  };

  const handleAddExternalParticipant = async (name: string) => {
    await saveEvent(
      (current) => ({
        ...current,
        participants: [...current.participants, { memberId: createId(), externalName: name, status: "pending" }]
      }),
      { pending: "Adicionando participante...", success: "Participante externo adicionado", error: "Erro ao adicionar participante" }
    );
  };

  const handleRemoveParticipant = (memberId: string) => {
    saveEvent(
      (current) => ({
        ...current,
        participants: current.participants.filter((participant) => participant.memberId !== memberId)
      }),
      { pending: "Removendo participante...", success: "Participante removido", error: "Erro ao remover participante" }
    );
  };

  const handleChangeStatus = (memberId: string, status: ParticipantStatus) => {
    saveEvent(
      (current) => ({
        ...current,
        participants: current.participants.map((participant) =>
          participant.memberId === memberId
            ? {
                memberId,
                ...(participant.externalName && { externalName: participant.externalName }),
                status,
                ...(status === "paid" && { paidAt: new Date().toISOString() })
              }
            : participant
        )
      }),
      { pending: "Salvando...", success: `Marcado como ${participantStatusLabels[status].toLowerCase()}`, error: "Erro ao salvar" }
    );
  };

  const handleSaveTransaction = async (data: EventTransactionFormData, transactionId?: string) => {
    await saveEvent(
      (current) => ({
        ...current,
        transactions: transactionId
          ? current.transactions.map((transaction) => (transaction.id === transactionId ? { ...data, id: transactionId } : transaction))
          : [...current.transactions, { ...data, id: createId() }]
      }),
      {
        pending: "Salvando...",
        success: transactionId ? "Movimentação atualizada" : data.type === "entry" ? "Entrada lançada" : "Saída lançada",
        error: "Erro ao salvar"
      }
    );
  };

  const handleRemoveTransaction = async (transactionId: string) => {
    await saveEvent(
      (current) => ({
        ...current,
        transactions: current.transactions.filter((transaction) => transaction.id !== transactionId)
      }),
      { pending: "Excluindo...", success: "Movimentação excluída", error: "Erro ao excluir" }
    );
  };

  const handleExport = (mode: ExportMode) => {
    if (!event) return;
    const titleRows = [[event.data.title, formatDate(event.data.date)], []];

    const bodyRows =
      mode === "complete"
        ? [csvHeader, ...participantRows.map(toCsvRow)]
        : participantStatusOptions.flatMap((option) => {
            const rows = participantRows.filter((row) => row.status === option.value);
            return [[`${option.pluralLabel} (${rows.length})`], csvHeader, ...rows.map(toCsvRow), []];
          });

    const suffix = mode === "complete" ? "participantes" : "participantes-por-situacao";
    downloadFile(buildCsv([...titleRows, ...bodyRows]), `${slugify(event.data.title)}-${suffix}.csv`, "text/csv;charset=utf-8");
  };

  return {
    event,
    members,
    isLoading,
    error,
    canEdit: canEdit(),
    summary,
    participantRows,
    availableMembers,
    loadEvent,
    handleUpdateInfo,
    handleDeleteEvent,
    handleAddParticipants,
    handleAddExternalParticipant,
    handleRemoveParticipant,
    handleChangeStatus,
    handleSaveTransaction,
    handleRemoveTransaction,
    handleExport
  };
};

export default useEventDetailsPage;
