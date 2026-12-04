export interface UsePwaInstall {
  canInstall: boolean;
  isGuideOpen: boolean;
  handleInstall: () => Promise<void>;
  handleCloseGuide: () => void;
}
