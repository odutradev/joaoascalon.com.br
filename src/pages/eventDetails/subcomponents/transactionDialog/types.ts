import type { EventTransaction, EventTransactionType } from "@utils/types/models/event";

export interface TransactionDialogProps {
  open: boolean;
  transaction?: EventTransaction;
  onClose: () => void;
}

export interface TransactionFormState {
  type: EventTransactionType;
  title: string;
  amount: string;
  category: string;
  date: string;
}
