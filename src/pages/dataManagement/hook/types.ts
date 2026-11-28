import type { ChangeEvent } from "react";

import type { CollectionInfo, ExportFormat } from "@actions/dataManagement/types";

export type PendingConfirm = { kind: "collection"; name: string; label: string } | { kind: "project" };

export interface UseDataManagementPage {
  collections: CollectionInfo[];
  totalDocuments: number;
  isLoading: boolean;
  error: string | null;
  pendingConfirm: PendingConfirm | null;
  loadCollections: () => Promise<void>;
  handleExportProject: () => void;
  handleExportCollection: (collection: string, format: ExportFormat) => void;
  handleImportFile: (event: ChangeEvent<HTMLInputElement>) => void;
  handleAskClearCollection: (collection: CollectionInfo) => void;
  handleAskDeleteAll: () => void;
  handleCloseConfirm: () => void;
  handleConfirm: () => void;
}
