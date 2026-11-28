import { useCallback, useEffect, useState } from "react";

import {
  deleteCollection,
  deleteProject,
  exportCollection,
  exportProject,
  getCollectionsInfo,
  importProject
} from "@actions/dataManagement";
import { downloadFile } from "@utils/functions/download";
import { todayInputValue } from "@utils/functions/format";
import runAction from "@hooks/useAction";

import type { ChangeEvent } from "react";
import type { PendingConfirm, UseDataManagementPage } from "./types";
import type { CollectionInfo, ExportFormat, ProjectBackup } from "@actions/dataManagement/types";

const mimeTypes: Record<ExportFormat, string> = { json: "application/json", csv: "text/csv;charset=utf-8" };

const isProjectBackup = (value: unknown): value is ProjectBackup =>
  !!value && typeof value === "object" && !Array.isArray(value) && Object.values(value).every(Array.isArray);

const useDataManagementPage = (): UseDataManagementPage => {
  const [collections, setCollections] = useState<CollectionInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(null);

  const loadCollections = useCallback(async () => {
    const result = await getCollectionsInfo();
    if ("error" in result) setError(result.error);
    else {
      setError(null);
      setCollections(result);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  const totalDocuments = collections.reduce((total, collection) => total + collection.count, 0);

  const handleExportProject = () => {
    runAction({
      action: async () => {
        const result = await exportProject();
        if (!("error" in result)) downloadFile(result, `backup-caixa-${todayInputValue()}.json`, mimeTypes.json);
        return result;
      },
      toastMessages: { pending: "Gerando backup...", success: "Backup baixado", error: "Erro ao gerar backup" }
    }).catch(() => undefined);
  };

  const handleExportCollection = (collection: string, format: ExportFormat) => {
    runAction({
      action: async () => {
        const result = await exportCollection(collection, format);
        if (!("error" in result)) downloadFile(result, `${collection}-${todayInputValue()}.${format}`, mimeTypes[format]);
        return result;
      },
      toastMessages: { pending: "Exportando...", success: "Arquivo baixado", error: "Erro ao exportar" }
    }).catch(() => undefined);
  };

  // O import cria documentos novos: restaurar sobre dados existentes duplica registros
  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    runAction({
      action: async () => {
        const parsed: unknown = JSON.parse(await file.text());
        if (!isProjectBackup(parsed)) return { error: "Arquivo não é um backup do projeto" };
        return await importProject(parsed);
      },
      toastMessages: { pending: "Importando backup...", success: "Backup importado", error: "Erro ao importar" },
      callback: loadCollections
    }).catch(() => undefined);
  };

  const handleAskClearCollection = (collection: CollectionInfo) =>
    setPendingConfirm({ kind: "collection", name: collection.name, label: collection.label });

  const handleAskDeleteAll = () => setPendingConfirm({ kind: "project" });

  const handleCloseConfirm = () => setPendingConfirm(null);

  const handleConfirm = () => {
    if (!pendingConfirm) return;
    const target = pendingConfirm;
    runAction({
      action: async () => (target.kind === "project" ? await deleteProject() : await deleteCollection(target.name)),
      toastMessages: { pending: "Apagando...", success: "Dados apagados", error: "Erro ao apagar" },
      callback: loadCollections
    }).catch(() => undefined);
  };

  return {
    collections,
    totalDocuments,
    isLoading,
    error,
    pendingConfirm,
    loadCollections,
    handleExportProject,
    handleExportCollection,
    handleImportFile,
    handleAskClearCollection,
    handleAskDeleteAll,
    handleCloseConfirm,
    handleConfirm
  };
};

export default useDataManagementPage;
