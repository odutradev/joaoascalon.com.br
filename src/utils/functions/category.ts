import { normalizeSearch } from "@utils/functions/format";

export const createCategoryKey = (label: string) => {
  const slug = normalizeSearch(label)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `${slug || "categoria"}-${Date.now().toString(36)}`;
};
