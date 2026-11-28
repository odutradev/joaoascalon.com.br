export interface ResponseError {
  error: string;
}

export type TypeOrError<T> = Promise<T | ResponseError>;

export interface ResponseDeleted {
  message: string;
  deletedCount?: number;
}

export type DeletedOrError = TypeOrError<ResponseDeleted>;

// Documento do KV do PocketRun: os campos da aplicação ficam sempre dentro de `data`
export interface KvRecord<T> {
  id: string;
  appId: string;
  projectId: string;
  collectionName: string;
  data: T;
  createdByRole: string;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}

export interface KvPage<T> {
  data: KvRecord<T>[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type KvFilters = Record<string, string | number | boolean>;
