import type { TransactionRecord, TransactionType } from "@utils/types/models/transaction";

export interface TransactionFormDialogProps {
  open: boolean;
  transaction?: TransactionRecord;
  defaultType?: TransactionType;
  defaultMonth?: Date;
  onClose: () => void;
  onSaved: () => void;
}

export interface TransactionFormState {
  type: TransactionType;
  title: string;
  amount: string;
  category: string;
  date: string;
  completed: boolean;
  dueDate: string;
  description: string;
}
