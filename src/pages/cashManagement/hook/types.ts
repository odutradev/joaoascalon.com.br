import type { ChangeEvent } from "react";

import type { CashSummary, TransactionRecord, TransactionType } from "@utils/types/models/transaction";

export type CashFilter = "all" | "entry" | "exit" | "pending";

export interface TransactionGroup {
  key: string;
  label: string;
  records: TransactionRecord[];
}

export interface UseCashManagementPage {
  isLoading: boolean;
  error: string | null;
  canEdit: boolean;
  month: Date;
  summary: CashSummary;
  filter: CashFilter;
  counts: Record<CashFilter, number>;
  search: string;
  groups: TransactionGroup[];
  isFormOpen: boolean;
  formType: TransactionType;
  editing?: TransactionRecord;
  loadTransactions: () => Promise<void>;
  handleChangeMonth: (offset: number) => void;
  handleFilter: (event: unknown, value: CashFilter | null) => void;
  handleSearch: (event: ChangeEvent<HTMLInputElement>) => void;
  handleOpenCreate: (type?: TransactionType) => void;
  handleOpenEdit: (record: TransactionRecord) => void;
  handleCloseForm: () => void;
  handleConfirm: (record: TransactionRecord) => void;
}
