import { useState } from "react";

import usePwaStore from "@stores/pwa";
import { isIos } from "@utils/functions/pwa";

import type { UsePwaInstall } from "./types";

const usePwaInstall = (): UsePwaInstall => {
  const { installPrompt, isInstalled, setInstallPrompt, setInstalled } = usePwaStore();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  const canInstall = !isInstalled && (!!installPrompt || isIos());

  const handleInstall = async () => {
    if (!installPrompt) {
      setIsGuideOpen(true);
      return;
    }
    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    setInstallPrompt(null);
    if (outcome === "accepted") setInstalled(true);
  };

  return { canInstall, isGuideOpen, handleInstall, handleCloseGuide: () => setIsGuideOpen(false) };
};

export default usePwaInstall;
