import { useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { participantStatusLabels, participantStatusOptions } from "@assets/data/participantStatus";
import { deleteEvent, getEventById, updateEvent } from "@actions/events";
import { createTransaction, deleteTransactionById } from "@actions/transactions";
import { eventStatusOptions } from "@assets/data/eventStatus";
import { getEventStatus, splitAmount } from "@utils/functions/eventStatus";
import { addActivity } from "@utils/functions/eventActivity";
import { createId } from "@utils/functions/id";
import { buildCsv, downloadFile, slugify } from "@utils/functions/download";
import { getEventSummary } from "@utils/functions/eventSummary";
import { formatCurrency, formatDate, todayInputValue } from "@utils/functions/format";
import { formatCpf } from "@utils/functions/cpf";
import { getAllMembers } from "@actions/members";
import useEventDetailsStore from "./store";
import runAction from "@hooks/useAction";
import useCategories from "@hooks/useCategories";
import useAuthStore from "@stores/auth";

import type { ExportMode, ParticipantRow, UseEventDetailsPage } from "./types";
import type { EventFormData, EventTransactionFormData } from "@utils/validations/event";
import type {
  EventActivityInput,
  EventClosure,
  EventClosureMode,
  EventStatus,
  ParticipantStatus,
  ScoutEvent
} from "@utils/types/models/event";
import type { ToastMessages } from "@hooks/useAction/types";

const csvHeader = ["Nome", "CPF", "Data de nascimento", "Registro escoteiro", "Situação"];

const toCsvRow = (row: ParticipantRow): string[] => [
  row.name,
  row.member?.data.cpf ? formatCpf(row.member.data.cpf) : "",
  row.member?.data.birthDate ? formatDate(row.member.data.birthDate) : "",
  row.member?.data.scoutRegistration ?? "",
  participantStatusLabels[row.status]
];

const useEventDetailsPage = (): UseEventDetailsPage => {
  const navigate = useNavigate();
  const { canEdit } = useAuthStore();
  const { event, members, isLoading, error, setEvent, setMembers, setLoading, setError } = useEventDetailsStore();
  const { getCategoryOptions } = useCategories();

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
  const status = event ? getEventStatus(event.data) : "fundraising";
  const isClosed = status === "closed";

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

  const getParticipantName = (current: ScoutEvent, memberId: string) => {
    const participant = current.participants.find((item) => item.memberId === memberId);
    return members.find((member) => member.id === memberId)?.data.name ?? participant?.externalName ?? "Participante";
  };

  const saveEvent = async (
    buildNext: (current: ScoutEvent) => ScoutEvent,
    toastMessages: Partial<ToastMessages>,
    buildActivity: (current: ScoutEvent) => EventActivityInput
  ) => {
    const current = useEventDetailsStore.getState().event;
    if (!current) return;
    const next = addActivity(buildNext(current.data), buildActivity(current.data));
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
    }, () => ({ type: "info", description: "Dados do evento editados" }));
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
      },
      (current) => ({
        type: "participants",
        description:
          memberIds.length === 1
            ? `${getParticipantName(current, memberIds[0] ?? "")} adicionado`
            : `${memberIds.length} participantes adicionados`
      })
    );
  };

  const handleAddExternalParticipant = async (name: string) => {
    await saveEvent(
      (current) => ({
        ...current,
        participants: [...current.participants, { memberId: createId(), externalName: name, status: "pending" }]
      }),
      { pending: "Adicionando participante...", success: "Participante externo adicionado", error: "Erro ao adicionar participante" },
      () => ({ type: "participants", description: `${name} adicionado como externo` })
    );
  };

  const handleRemoveParticipant = (memberId: string) => {
    saveEvent(
      (current) => ({
        ...current,
        participants: current.participants.filter((participant) => participant.memberId !== memberId)
      }),
      { pending: "Removendo participante...", success: "Participante removido", error: "Erro ao remover participante" },
      (current) => ({ type: "participants", description: `${getParticipantName(current, memberId)} removido` })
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
      { pending: "Salvando...", success: `Marcado como ${participantStatusLabels[status].toLowerCase()}`, error: "Erro ao salvar" },
      (current) => ({
        type: "payment",
        description: `${getParticipantName(current, memberId)} marcado como ${participantStatusLabels[status].toLowerCase()}`
      })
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
      },
      () => ({
        type: "cashbox",
        description: transactionId
          ? `Movimentação "${data.title}" editada`
          : `${data.type === "entry" ? "Entrada" : "Saída"} "${data.title}" de ${formatCurrency(data.amount)} lançada`
      })
    );
  };

  const handleRemoveTransaction = async (transactionId: string) => {
    await saveEvent(
      (current) => ({
        ...current,
        transactions: current.transactions.filter((transaction) => transaction.id !== transactionId)
      }),
      { pending: "Excluindo...", success: "Movimentação excluída", error: "Erro ao excluir" },
      (current) => ({
        type: "cashbox",
        description: `Movimentação "${current.transactions.find((transaction) => transaction.id === transactionId)?.title ?? ""}" excluída`
      })
    );
  };

  const handleChangeEventStatus = (nextStatus: EventStatus) => {
    const label = eventStatusOptions.find((option) => option.value === nextStatus)?.label ?? "";
    saveEvent((current) => ({ ...current, status: nextStatus }), {
      pending: "Salvando...",
      success: `Evento em ${label.toLowerCase()}`,
      error: "Erro ao alterar a situação"
    }, () => ({ type: "status", description: `Situação alterada para ${label}` }));
  };

  const handleCloseEvent = async (mode: EventClosureMode) => {
    if (!event || !summary) return;
    const amount = Math.max(Math.round(summary.balance * 100) / 100, 0);
    const closureMode: EventClosureMode = amount > 0 ? mode : "none";
    const now = new Date().toISOString();
    const eventTransactionId = closureMode === "none" ? undefined : createId();
    const cashCategories = getCategoryOptions("cash", "entry");
    const cashCategory = cashCategories.find((category) => category.key === "eventos")?.key ?? cashCategories[0]?.key ?? "";

    const buildNext = (cashTransactionId?: string): ScoutEvent => {
      const closure: EventClosure = {
        mode: closureMode,
        amount,
        closedAt: now,
        ...(closureMode === "distribute" && {
          recipientsCount: summary.paidCount,
          amountPerRecipient: splitAmount(amount, summary.paidCount)
        }),
        ...(eventTransactionId && { eventTransactionId }),
        ...(cashTransactionId && { cashTransactionId })
      };
      const closingTransactions = eventTransactionId
        ? [
            {
              id: eventTransactionId,
              type: "exit" as const,
              title: closureMode === "cash" ? "Saldo enviado ao caixa" : "Saldo distribuído aos participantes",
              amount,
              date: todayInputValue()
            }
          ]
        : [];
      const closedDescription = {
        cash: `Evento encerrado · ${formatCurrency(amount)} enviado ao caixa`,
        distribute: `Evento encerrado · ${formatCurrency(amount)} distribuído entre ${summary.paidCount} participantes`,
        none: "Evento encerrado sem saldo restante"
      }[closureMode];
      return addActivity(
        { ...event.data, status: "closed", closure, transactions: [...event.data.transactions, ...closingTransactions] },
        { type: "closed", description: closedDescription }
      );
    };

    let next = buildNext();
    await runAction({
      action: async () => {
        if (closureMode === "cash") {
          const cashResult = await createTransaction({
            type: "entry",
            title: `Saldo do evento ${event.data.title}`,
            amount,
            category: cashCategory,
            completed: true,
            createdAt: now,
            confirmationDate: now
          });
          if ("error" in cashResult) return cashResult;
          next = buildNext(cashResult.id);
        }
        return await updateEvent(event.id, next);
      },
      toastMessages: { pending: "Encerrando evento...", success: "Evento encerrado", error: "Erro ao encerrar evento" }
    }).then(
      () => setEvent({ ...event, data: next }),
      () => undefined
    );
  };

  const handleReopenEvent = async () => {
    if (!event) return;
    const { closure, ...rest } = event.data;
    const next = addActivity(
      {
        ...rest,
        status: "closing",
        transactions: rest.transactions.filter((transaction) => transaction.id !== closure?.eventTransactionId)
      },
      { type: "reopened", description: "Evento reaberto para ajustes" }
    );
    await runAction({
      action: async () => {
        if (closure?.cashTransactionId) await deleteTransactionById("entry", closure.cashTransactionId);
        return await updateEvent(event.id, next);
      },
      toastMessages: { pending: "Reabrindo evento...", success: "Evento reaberto", error: "Erro ao reabrir evento" }
    }).then(
      () => setEvent({ ...event, data: next }),
      () => undefined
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
    canEdit: canEdit() && !isClosed,
    canManage: canEdit(),
    status,
    isClosed,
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
    handleChangeEventStatus,
    handleCloseEvent,
    handleReopenEvent,
    handleExport
  };
};

export default useEventDetailsPage;
