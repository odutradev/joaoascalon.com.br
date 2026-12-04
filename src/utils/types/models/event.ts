import type { KvRecord } from "@utils/types/action";

export type ParticipantStatus = "pending" | "paid" | "exempt";

export type EventTransactionType = "entry" | "exit";

export type EventStatus = "fundraising" | "running" | "closing" | "closed";

export type EventActivityType = "info" | "status" | "closed" | "reopened" | "participants" | "payment" | "cashbox";

export interface EventActivity {
  id: string;
  type: EventActivityType;
  description: string;
  at: string;
}

export type EventActivityInput = Pick<EventActivity, "type" | "description">;

export type EventClosureMode = "cash" | "distribute" | "none";

export interface EventClosure {
  mode: EventClosureMode;
  amount: number;
  closedAt: string;
  recipientsCount?: number;
  amountPerRecipient?: number;
  eventTransactionId?: string;
  cashTransactionId?: string;
}

export interface EventParticipant {
  memberId: string;
  externalName?: string;
  status: ParticipantStatus;
  paidAt?: string;
}

export interface EventTransaction {
  id: string;
  type: EventTransactionType;
  title: string;
  amount: number;
  category?: string;
  date: string;
}

export interface ScoutEvent {
  title: string;
  description?: string;
  date: string;
  pricePerPerson: number;
  goal: number;
  status?: EventStatus;
  closure?: EventClosure;
  history?: EventActivity[];
  participants: EventParticipant[];
  transactions: EventTransaction[];
}

export type EventRecord = KvRecord<ScoutEvent>;

export interface EventSummary {
  participantsCount: number;
  paidCount: number;
  pendingCount: number;
  exemptCount: number;
  paymentsTotal: number;
  expectedTotal: number;
  pendingTotal: number;
  extraEntries: number;
  exits: number;
  raised: number;
  balance: number;
  goalProgress: number;
}
