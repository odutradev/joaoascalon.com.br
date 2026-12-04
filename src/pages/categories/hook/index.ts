import { useEffect, useState } from "react";

import { saveCategorySettings } from "@actions/categories";
import { defaultCategories } from "@assets/data/categories";
import { createCategoryKey } from "@utils/functions/category";
import { normalizeSearch } from "@utils/functions/format";
import useCategories from "@hooks/useCategories";
import runAction from "@hooks/useAction";

import type { Category, CategoryScope, CategorySettings, CategoryType } from "@utils/types/models/category";
import type { CategoryTarget, UseCategoriesPage } from "./types";

const useCategoriesPage = (): UseCategoriesPage => {
  const { categories, recordId, setCategories, loadCategories } = useCategories();

  const [scope, setScope] = useState<CategoryScope>("cash");
  const [dialog, setDialog] = useState<CategoryTarget | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CategoryTarget | null>(null);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const groups = categories[scope] ?? defaultCategories[scope];

  const withGroup = (type: CategoryType, list: Category[]): CategorySettings => ({
    ...categories,
    [scope]: { ...groups, [type]: list }
  });

  const save = (next: CategorySettings, success: string) =>
    runAction({
      action: async () => await saveCategorySettings(recordId, next),
      toastMessages: { pending: "Salvando...", success, error: "Erro ao salvar categorias" },
      callback: (record) => setCategories(record.data, record.id)
    }).then(
      () => true,
      () => false
    );

  const handleScopeChange = (value: CategoryScope) => setScope(value);

  const handleOpenCreate = (type: CategoryType) => setDialog({ type });

  const handleOpenEdit = (type: CategoryType, category: Category) => setDialog({ type, category });

  const handleCloseDialog = () => setDialog(null);

  const handleSubmit = async (label: string) => {
    if (!dialog) return undefined;
    const { type, category } = dialog;
    const list = groups[type];
    const isDuplicate = list.some((item) => item.key !== category?.key && normalizeSearch(item.label) === normalizeSearch(label));
    if (isDuplicate) return "Já existe uma categoria com esse nome";

    const nextList = category
      ? list.map((item) => (item.key === category.key ? { ...item, label } : item))
      : [...list, { key: createCategoryKey(label), label }];
    const isSaved = await save(withGroup(type, nextList), category ? "Categoria renomeada" : "Categoria criada");
    if (isSaved) setDialog(null);
    return undefined;
  };

  const handleAskDelete = (type: CategoryType, category: Category) => setDeleteTarget({ type, category });

  const handleCloseDelete = () => setDeleteTarget(null);

  const handleConfirmDelete = () => {
    if (!deleteTarget?.category) return;
    const { type, category } = deleteTarget;
    save(
      withGroup(
        type,
        groups[type].filter((item) => item.key !== category.key)
      ),
      "Categoria excluída"
    );
  };

  return {
    scope,
    groups,
    dialog,
    deleteTarget,
    handleScopeChange,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseDialog,
    handleSubmit,
    handleAskDelete,
    handleCloseDelete,
    handleConfirmDelete
  };
};

export default useCategoriesPage;
