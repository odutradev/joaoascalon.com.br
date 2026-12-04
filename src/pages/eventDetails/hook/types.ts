import type { EventFormData, EventTransactionFormData } from "@utils/validations/event";
import type { EventClosureMode, EventParticipant, EventRecord, EventStatus, EventSummary, ParticipantStatus } from "@utils/types/models/event";
import type { MemberRecord } from "@utils/types/models/member";

export interface EventDetailsStore {
  event: EventRecord | null;
  members: MemberRecord[];
  isLoading: boolean;
  error: string | null;
  setEvent: (event: EventRecord | null) => void;
  setMembers: (members: MemberRecord[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export interface ParticipantRow extends EventParticipant {
  name: string;
  isExternal: boolean;
  member?: MemberRecord;
}

export type ExportMode = "complete" | "byStatus";

export interface UseEventDetailsPage {
  event: EventRecord | null;
  members: MemberRecord[];
  isLoading: boolean;
  error: string | null;
  canEdit: boolean;
  canManage: boolean;
  status: EventStatus;
  isClosed: boolean;
  summary: EventSummary | null;
  participantRows: ParticipantRow[];
  availableMembers: MemberRecord[];
  loadEvent: (eventId: string) => Promise<void>;
  handleUpdateInfo: (data: EventFormData) => Promise<void>;
  handleDeleteEvent: () => void;
  handleAddParticipants: (memberIds: string[]) => Promise<void>;
  handleAddExternalParticipant: (name: string) => Promise<void>;
  handleRemoveParticipant: (memberId: string) => void;
  handleChangeStatus: (memberId: string, status: ParticipantStatus) => void;
  handleSaveTransaction: (data: EventTransactionFormData, transactionId?: string) => Promise<void>;
  handleRemoveTransaction: (transactionId: string) => Promise<void>;
  handleChangeEventStatus: (status: EventStatus) => void;
  handleCloseEvent: (mode: EventClosureMode) => Promise<void>;
  handleReopenEvent: () => Promise<void>;
  handleExport: (mode: ExportMode) => void;
}
