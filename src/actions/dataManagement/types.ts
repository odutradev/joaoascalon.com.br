export type ExportFormat = "json" | "csv";

export interface CollectionInfo {
  name: string;
  label: string;
  count: number;
}

// Backup do projeto: coleção -> lista de documentos exportados
export type ProjectBackup = Record<string, unknown[]>;

export interface ImportResult {
  imported: boolean;
  totalCount: number;
  collections: Record<string, number>;
}
