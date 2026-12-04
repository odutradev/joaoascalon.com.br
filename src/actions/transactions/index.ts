import { createDocument, deleteDocument, listDocuments, replaceDocument } from "@actions/kv";

import type { Transaction, TransactionRecord, TransactionType } from "@utils/types/models/transaction";
import type { TypeOrError } from "@utils/types/action";

export const transactionCollections: Record<TransactionType, string> = {
  entry: "transaction-entries",
  exit: "transaction-exits"
};

const byDateDesc = (a: TransactionRecord, b: TransactionRecord) => b.data.createdAt.localeCompare(a.data.createdAt);

export const getAllTransactions = async (): TypeOrError<TransactionRecord[]> => {
  const [entries, exits] = await Promise.all([
    listDocuments<Transaction>(transactionCollections.entry),
    listDocuments<Transaction>(transactionCollections.exit)
  ]);
  if ("error" in entries) return entries;
  if ("error" in exits) return exits;
  return [...entries, ...exits].sort(byDateDesc);
};

export const createTransaction = (data: Transaction) => createDocument(transactionCollections[data.type], data);

export const updateTransaction = (record: TransactionRecord, data: Transaction) =>
  replaceDocument(record.collectionName, record.id, { ...data, type: record.data.type });

export const setTransactionCompleted = (record: TransactionRecord, completed: boolean) =>
  replaceDocument<Transaction>(record.collectionName, record.id, {
    ...record.data,
    completed,
    confirmationDate: completed ? new Date().toISOString() : undefined
  });

export const deleteTransaction = (record: TransactionRecord) => deleteDocument(record.collectionName, record.id);

export const deleteTransactionById = (type: TransactionType, id: string) => deleteDocument(transactionCollections[type], id);
