import type { Category, CategoryGroup, CategoryScope, CategoryType } from "@utils/types/models/category";

export interface CategoryTarget {
  type: CategoryType;
  category?: Category;
}

export interface UseCategoriesPage {
  scope: CategoryScope;
  groups: CategoryGroup;
  dialog: CategoryTarget | null;
  deleteTarget: CategoryTarget | null;
  handleScopeChange: (scope: CategoryScope) => void;
  handleOpenCreate: (type: CategoryType) => void;
  handleOpenEdit: (type: CategoryType, category: Category) => void;
  handleCloseDialog: () => void;
  handleSubmit: (label: string) => Promise<string | undefined>;
  handleAskDelete: (type: CategoryType, category: Category) => void;
  handleCloseDelete: () => void;
  handleConfirmDelete: () => void;
}
