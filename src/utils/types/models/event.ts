import type { KvRecord } from "@utils/types/action";

export type ParticipantStatus = "pending" | "paid" | "exempt";

export type EventTransactionType = "entry" | "exit";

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
