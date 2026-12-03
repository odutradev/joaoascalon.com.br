import type { MascotAnimation, MascotBackground, MascotColor, MascotExportFormat, MascotVariant } from "@utils/types/mascot";

export interface MascotPreviewOptions {
  variant: MascotVariant;
  animation: MascotAnimation;
  background: Exclude<MascotBackground, "transparent">;
}

export interface MascotExportOptions {
  variant: MascotVariant;
  format: MascotExportFormat;
  width: number;
  background: MascotBackground;
}

export interface MascotPageStore {
  preview: MascotPreviewOptions;
  exportOptions: MascotExportOptions;
  isExporting: boolean;
  setPreview: (preview: Partial<MascotPreviewOptions>) => void;
  setExportOptions: (exportOptions: Partial<MascotExportOptions>) => void;
  setExporting: (isExporting: boolean) => void;
}

export interface UseMascotPage {
  colors: MascotColor[];
  preview: MascotPreviewOptions;
  exportOptions: MascotExportOptions;
  exportHeight: number;
  exportFileName: string;
  isExporting: boolean;
  handlePreviewChange: <K extends keyof MascotPreviewOptions>(key: K, value: MascotPreviewOptions[K] | null) => void;
  handleExportChange: <K extends keyof MascotExportOptions>(key: K, value: MascotExportOptions[K] | null) => void;
  handleCopyColor: (color: MascotColor) => Promise<void>;
  handleDownload: () => Promise<void>;
}
