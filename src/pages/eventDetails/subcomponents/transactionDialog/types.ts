import type { EventTransactionType } from "@utils/types/models/event";

export interface TransactionDialogProps {
  type: EventTransactionType | null;
  onClose: () => void;
}

export interface TransactionFormState {
  title: string;
  amount: string;
  category: string;
  date: string;
}
