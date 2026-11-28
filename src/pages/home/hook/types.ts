import type { EventRecord, EventSummary } from "@utils/types/models/event";
import type { CashSummary, TransactionRecord, TransactionType } from "@utils/types/models/transaction";

export interface EventPreview {
  record: EventRecord;
  summary: EventSummary;
}

export interface UseHomePage {
  isLoading: boolean;
  error: string | null;
  canEdit: boolean;
  currentMonth: Date;
  summary: CashSummary;
  recentTransactions: TransactionRecord[];
  latestEvents: EventPreview[];
  isFormOpen: boolean;
  formType: TransactionType;
  editing?: TransactionRecord;
  loadData: () => Promise<void>;
  handleOpenCreate: (type: TransactionType) => void;
  handleOpenEdit: (record: TransactionRecord) => void;
  handleCloseForm: () => void;
  handleConfirm: (record: TransactionRecord) => void;
}
