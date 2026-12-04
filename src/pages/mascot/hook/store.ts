import { create } from "zustand";

import type { MascotPageStore } from "./types";

const useMascotPageStore = create<MascotPageStore>()((set) => ({
  preview: { variant: "full", animation: "wave", background: "light" },
  exportOptions: { variant: "full", format: "png", width: 1024, background: "transparent" },
  isExporting: false,
  setPreview: (preview) => set((state) => ({ preview: { ...state.preview, ...preview } })),
  setExportOptions: (exportOptions) => set((state) => ({ exportOptions: { ...state.exportOptions, ...exportOptions } })),
  setExporting: (isExporting) => set({ isExporting })
}));

export default useMascotPageStore;
