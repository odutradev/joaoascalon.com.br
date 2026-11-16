import type { EventSummary, ScoutEvent } from "@utils/types/models/event";

export const getEventSummary = (event: ScoutEvent): EventSummary => {
  const participantsCount = event.participants.length;
  const paidCount = event.participants.filter((participant) => participant.status === "paid").length;
  const exemptCount = event.participants.filter((participant) => participant.status === "exempt").length;
  const pendingCount = participantsCount - paidCount - exemptCount;

  const paymentsTotal = paidCount * event.pricePerPerson;
  const expectedTotal = (participantsCount - exemptCount) * event.pricePerPerson;
  const pendingTotal = pendingCount * event.pricePerPerson;

  const extraEntries = event.transactions
    .filter((transaction) => transaction.type === "entry")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const exits = event.transactions
    .filter((transaction) => transaction.type === "exit")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  // A meta é comparada com o arrecadado (pagamentos + entradas avulsas), sem descontar as saídas
  const raised = paymentsTotal + extraEntries;
  const goalProgress = event.goal > 0 ? (raised / event.goal) * 100 : 0;

  return {
    participantsCount,
    paidCount,
    pendingCount,
    exemptCount,
    paymentsTotal,
    expectedTotal,
    pendingTotal,
    extraEntries,
    exits,
    raised,
    balance: raised - exits,
    goalProgress
  };
};
