import type { BeforeInstallPromptEvent } from "@utils/types/pwa";

type NavigatorWithStandalone = Navigator & { standalone?: boolean };

export const isStandalone = () =>
  window.matchMedia("(display-mode: standalone)").matches || !!(navigator as NavigatorWithStandalone).standalone;

export const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export const listenInstallPrompt = (
  onPrompt: (event: BeforeInstallPromptEvent) => void,
  onInstalled: () => void
) => {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    onPrompt(event as BeforeInstallPromptEvent);
  });
  window.addEventListener("appinstalled", onInstalled);
};
