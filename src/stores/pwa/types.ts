import type { BeforeInstallPromptEvent } from "@utils/types/pwa";

export interface PwaStore {
  installPrompt: BeforeInstallPromptEvent | null;
  isInstalled: boolean;
  setInstallPrompt: (installPrompt: BeforeInstallPromptEvent | null) => void;
  setInstalled: (isInstalled: boolean) => void;
}
