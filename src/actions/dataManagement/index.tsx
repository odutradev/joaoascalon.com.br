import { countDocuments } from "@actions/kv";
import { manageActionError } from "@utils/functions/action";
import api from "@utils/functions/api";

import type { CollectionInfo, ExportFormat, ImportResult, ProjectBackup } from "./types";
import type { DeletedOrError, TypeOrError } from "@utils/types/action";

export const appCollections: Omit<CollectionInfo, "count">[] = [
  { name: "transaction-entries", label: "Entradas do caixa" },
  { name: "transaction-exits", label: "Saídas do caixa" },
  { name: "events", label: "Eventos" },
  { name: "members", label: "Participantes" },
  { name: "categories", label: "Categorias" }
];

export const getCollectionsInfo = async (): TypeOrError<CollectionInfo[]> => {
  const counts = await Promise.all(appCollections.map((collection) => countDocuments(collection.name)));
  const failed = counts.find((count) => typeof count !== "number");
  if (failed && typeof failed !== "number") return failed;
  return appCollections.map((collection, index) => ({ ...collection, count: counts[index] as number }));
};

export const exportProject = async (): TypeOrError<Blob> => {
  try {
    const response = await api.get("/kv/project/export", { responseType: "blob" });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const exportCollection = async (collection: string, format: ExportFormat): TypeOrError<Blob> => {
  try {
    const response = await api.get(`/kv/${collection}/export`, { params: { format }, responseType: "blob" });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const importProject = async (data: ProjectBackup): TypeOrError<ImportResult> => {
  try {
    const response = await api.post<ImportResult>("/kv/project/import", { data });
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const deleteCollection = async (collection: string): DeletedOrError => {
  try {
    const response = await api.delete(`/kv/${collection}/delete-all`);
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};

export const deleteProject = async (): DeletedOrError => {
  try {
    const response = await api.delete("/kv/project/delete-all");
    return response.data;
  } catch (error) {
    return manageActionError(error);
  }
};
