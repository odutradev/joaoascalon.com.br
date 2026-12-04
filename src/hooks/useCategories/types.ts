import type { Category, CategoryScope, CategorySettings, CategoryType } from "@utils/types/models/category";

export interface UseCategories {
  categories: CategorySettings;
  recordId?: string;
  setCategories: (categories: CategorySettings, recordId?: string) => void;
  loadCategories: () => Promise<void>;
  getCategoryOptions: (scope: CategoryScope, type: CategoryType) => Category[];
  getCategoryLabel: (scope: CategoryScope, type: CategoryType, key?: string) => string;
}
