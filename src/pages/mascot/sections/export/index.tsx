import { Button, Typography } from "@mui/material";
import { FileDownloadOutlined } from "@mui/icons-material";

import SectionHeader from "@components/sectionHeader";
import OptionGroup from "@components/optionGroup";
import Mascot from "@components/mascot";
import { mascotBackgroundOptions, mascotPngWidths, mascotVariantOptions } from "@assets/data/mascot";
import useMascotPage from "@pages/mascot/hook";
import { Container, Footer, Options, Thumb } from "./styles";

const formatOptions = [
  { value: "png", label: "PNG" },
  { value: "svg", label: "SVG" }
] as const;

const ExportSection = () => {
  const { exportOptions, exportHeight, exportFileName, isExporting, handleExportChange, handleDownload } = useMascotPage();
  const isPng = exportOptions.format === "png";
  const sizeText = isPng ? `${exportOptions.width} × ${exportHeight} px` : "Vetor, qualquer tamanho";

  return (
    <section aria-labelledby="mascot-export-title">
      <SectionHeader id="mascot-export-title" title="Exportar" />
      <Container>
        <Thumb $background={exportOptions.background}>
          <Mascot variant={exportOptions.variant} size={exportOptions.variant === "badge" ? 160 : 136} decorative />
        </Thumb>

        <div>
          <Options>
            <OptionGroup
              label="Versão"
              value={exportOptions.variant}
              options={mascotVariantOptions}
              onChange={(value) => handleExportChange("variant", value)}
            />

            <OptionGroup
              label="Formato"
              value={exportOptions.format}
              options={formatOptions}
              onChange={(value) => handleExportChange("format", value)}
            />

            <OptionGroup
              label="Fundo"
              value={exportOptions.background}
              options={mascotBackgroundOptions}
              onChange={(value) => handleExportChange("background", value)}
            />

            {isPng && (
              <OptionGroup
                label="Largura"
                value={exportOptions.width}
                options={mascotPngWidths.map((width) => ({ value: width, label: String(width) }))}
                onChange={(value) => handleExportChange("width", value)}
              />
            )}
          </Options>

          <Footer>
            <div>
              <Typography fontWeight={600} sx={{ wordBreak: "break-all" }}>
                {exportFileName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {sizeText}
              </Typography>
            </div>
            <Button variant="contained" startIcon={<FileDownloadOutlined />} onClick={handleDownload} disabled={isExporting}>
              Baixar
            </Button>
          </Footer>
        </div>
      </Container>
    </section>
  );
};

export default ExportSection;
