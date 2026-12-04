import type { KvRecord } from "@utils/types/action";

export type CategoryScope = "cash" | "event";

export type CategoryType = "entry" | "exit";

export interface Category {
  key: string;
  label: string;
}

export type CategoryGroup = Record<CategoryType, Category[]>;

export type CategorySettings = Record<CategoryScope, CategoryGroup>;

export type CategorySettingsRecord = KvRecord<CategorySettings>;
