import type { EventFormData } from "@utils/validations/event";
import type { EventRecord, EventSummary } from "@utils/types/models/event";

export interface EventListItem {
  record: EventRecord;
  summary: EventSummary;
}

export interface UseEventsPage {
  events: EventListItem[];
  isLoading: boolean;
  error: string | null;
  canEdit: boolean;
  isFormOpen: boolean;
  handleOpenForm: () => void;
  handleCloseForm: () => void;
  handleCreate: (data: EventFormData) => Promise<void>;
  handleOpenEvent: (eventId: string) => void;
}
