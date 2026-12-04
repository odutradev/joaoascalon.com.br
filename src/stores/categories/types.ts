import type { CategorySettings } from "@utils/types/models/category";

export interface CategoryStore {
  categories: CategorySettings;
  recordId?: string;
  setCategories: (categories: CategorySettings, recordId?: string) => void;
}
