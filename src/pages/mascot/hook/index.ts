import { toast } from "react-toastify";

import fullBodySvg from "@assets/images/mascot/joaoAscalon.svg?raw";
import badgeSvg from "@assets/images/mascot/joaoAscalonBadge.svg?raw";
import { mascotAspectRatios, mascotBackgroundColors, mascotColors } from "@assets/data/mascot";
import { addSvgBackground, svgToPngBlob } from "@utils/functions/image";
import { downloadFile } from "@utils/functions/download";
import useMascotPageStore from "./store";
import runAction from "@hooks/useAction";

import type { MascotExportOptions, MascotPreviewOptions, UseMascotPage } from "./types";
import type { MascotColor, MascotVariant } from "@utils/types/mascot";

const sourceSvgs: Record<MascotVariant, string> = {
  full: fullBodySvg,
  badge: badgeSvg
};

const variantSlugs: Record<MascotVariant, string> = {
  full: "corpo-inteiro",
  badge: "selo"
};

const useMascotPage = (): UseMascotPage => {
  const { preview, exportOptions, isExporting, setPreview, setExportOptions, setExporting } = useMascotPageStore();

  const exportHeight = Math.round(exportOptions.width * mascotAspectRatios[exportOptions.variant]);
  const sizeSuffix = exportOptions.format === "png" ? `-${exportOptions.width}` : "";
  const exportFileName = `joao-ascalon-${variantSlugs[exportOptions.variant]}${sizeSuffix}.${exportOptions.format}`;

  // Os grupos de botões mandam null quando a opção já marcada é clicada de novo: mantém a atual
  const handlePreviewChange = <K extends keyof MascotPreviewOptions>(key: K, value: MascotPreviewOptions[K] | null) => {
    if (value !== null) setPreview({ [key]: value } as Partial<MascotPreviewOptions>);
  };

  const handleExportChange = <K extends keyof MascotExportOptions>(key: K, value: MascotExportOptions[K] | null) => {
    if (value !== null) setExportOptions({ [key]: value } as Partial<MascotExportOptions>);
  };

  const handleCopyColor = async ({ name, hex }: MascotColor) => {
    try {
      await navigator.clipboard.writeText(hex);
      toast.success(`${name} copiada: ${hex}`);
    } catch {
      toast.warning("Não foi possível copiar a cor");
    }
  };

  const buildFile = async (): Promise<Blob> => {
    const { variant, format, background } = exportOptions;
    const svg = background === "transparent" ? sourceSvgs[variant] : addSvgBackground(sourceSvgs[variant], mascotBackgroundColors[background]);
    if (format === "svg") return new Blob([svg], { type: "image/svg+xml" });
    return svgToPngBlob(svg, exportOptions.width, exportHeight);
  };

  const handleDownload = async () => {
    setExporting(true);
    await runAction({
      action: async () => {
        const file = await buildFile();
        downloadFile(file, exportFileName, file.type);
      },
      toastMessages: {
        pending: "Gerando arquivo...",
        success: "Download iniciado",
        error: "Erro ao gerar o arquivo"
      }
    }).catch(() => undefined);
    setExporting(false);
  };

  return {
    colors: mascotColors,
    preview,
    exportOptions,
    exportHeight,
    exportFileName,
    isExporting,
    handlePreviewChange,
    handleExportChange,
    handleCopyColor,
    handleDownload
  };
};

export default useMascotPage;
