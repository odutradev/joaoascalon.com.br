import type { EventRecord, EventSummary } from "@utils/types/models/event";
import type { CashSummary, TransactionRecord } from "@utils/types/models/transaction";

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
  loadData: () => Promise<void>;
}
