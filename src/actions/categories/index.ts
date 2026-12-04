import { createDocument, listDocuments, replaceDocument } from "@actions/kv";

import type { CategorySettings, CategorySettingsRecord } from "@utils/types/models/category";
import type { TypeOrError } from "@utils/types/action";

const collection = "categories";

export const getCategorySettings = async (): TypeOrError<CategorySettingsRecord | null> => {
  const result = await listDocuments<CategorySettings>(collection);
  if ("error" in result) return result;
  return result[0] ?? null;
};

export const saveCategorySettings = (id: string | undefined, data: CategorySettings) =>
  id ? replaceDocument(collection, id, data) : createDocument(collection, data);
