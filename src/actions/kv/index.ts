import { manageActionError } from "@utils/functions/action";
import api from "@utils/functions/api";

import type { DeletedOrError, KvFilters, KvPage, KvRecord, TypeOrError } from "@utils/types/action";

const pageLimit = 500;

// Lê a coleção inteira, página por página (o KV devolve no máximo 500 por chamada)
export const listDocuments = async <T>(collection: string, filters: KvFilters = {}): TypeOrError<KvRecord<T>[]> => {
  try {
    const documents: KvRecord<T>[] = [];
    let page = 1;
    let totalPages = 1;
    do {
      const response = await api.get<KvPage<T>>(`/kv/${collection}/get-all`, {
        params: { ...filters, page, limit: pageLimit }
      });
      documents.push(...response.data.data);
      totalPages = response.data.totalPages;
      page += 1;
    } while (page <= totalPages);
    return documents;
  } catch (error) {
    return manageActionError(error);
  }
};

export const getDocument = async <T>(collection: string, id: string): TypeOrError<KvRecord<T>> => {
  try {
    const response = await api.get<KvRecord<T>>(`/kv/${collection}/get/${id}`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const createDocument = async <T>(collection: string, data: T): TypeOrError<KvRecord<T>> => {
  try {
    const response = await api.post<KvRecord<T>>(`/kv/${collection}/create`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

// Substitui o `data` inteiro: campos removidos no app também somem no servidor
export const replaceDocument = async <T>(collection: string, id: string, data: T): TypeOrError<KvRecord<T>> => {
  try {
    const response = await api.put<KvRecord<T>>(`/kv/${collection}/replace/${id}`, { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const deleteDocument = async (collection: string, id: string): DeletedOrError => {
  try {
    const response = await api.delete(`/kv/${collection}/delete/${id}`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const countDocuments = async (collection: string): TypeOrError<number> => {
  try {
    const response = await api.get<{ count: number }>(`/kv/${collection}/count`);
    return response.data.count;
  } catch (error) {
    return manageActionError(error);
  }
};
