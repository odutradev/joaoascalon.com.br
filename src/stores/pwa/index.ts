import { create } from "zustand";

import { isStandalone } from "@utils/functions/pwa";

import type { PwaStore } from "./types";

const usePwaStore = create<PwaStore>()((set) => ({
  installPrompt: null,
  isInstalled: isStandalone(),
  setInstallPrompt: (installPrompt) => set({ installPrompt }),
  setInstalled: (isInstalled) => set({ isInstalled, ...(isInstalled && { installPrompt: null }) })
}));

export default usePwaStore;
