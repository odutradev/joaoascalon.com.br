import type { TransactionRecord } from "@utils/types/models/transaction";

export interface TransactionRowProps {
  record: TransactionRecord;
  showDate?: boolean;
  onClick?: (record: TransactionRecord) => void;
  onConfirm?: (record: TransactionRecord) => void;
}
