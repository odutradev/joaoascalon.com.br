import { useCallback } from "react";

import { getCategorySettings } from "@actions/categories";
import { defaultCategories } from "@assets/data/categories";
import useCategoryStore from "@stores/categories";

import type { CategoryScope, CategoryType } from "@utils/types/models/category";
import type { UseCategories } from "./types";

const useCategories = (): UseCategories => {
  const { categories, recordId, setCategories } = useCategoryStore();

  const loadCategories = useCallback(async () => {
    const result = await getCategorySettings();
    if (result && "error" in result) return;
    setCategories(result?.data ?? defaultCategories, result?.id);
  }, [setCategories]);

  const getCategoryOptions = useCallback(
    (scope: CategoryScope, type: CategoryType) => categories[scope]?.[type] ?? defaultCategories[scope][type],
    [categories]
  );

  const getCategoryLabel = useCallback(
    (scope: CategoryScope, type: CategoryType, key?: string) => {
      if (!key) return "";
      return getCategoryOptions(scope, type).find((category) => category.key === key)?.label ?? "Sem categoria";
    },
    [getCategoryOptions]
  );

  return { categories, recordId, setCategories, loadCategories, getCategoryOptions, getCategoryLabel };
};

export default useCategories;
