import { persist, createJSONStorage } from "zustand/middleware";
import { create } from "zustand";

import { defaultCategories } from "@assets/data/categories";

import type { CategoryStore } from "./types";

const useCategoryStore = create<CategoryStore>()(
  persist(
    (set) => ({
      categories: defaultCategories,
      recordId: undefined,
      setCategories: (categories, recordId) => set({ categories, recordId })
    }),
    {
      name: "categories-store",
      storage: createJSONStorage(() => localStorage)
    }
  )
);

export default useCategoryStore;
