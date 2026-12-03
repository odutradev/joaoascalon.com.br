import { Button, ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";
import { FileDownloadOutlined } from "@mui/icons-material";

import SectionHeader from "@components/sectionHeader";
import Mascot from "@components/mascot";
import { mascotBackgroundOptions, mascotPngWidths, mascotVariantOptions } from "@assets/data/mascot";
import useMascotPage from "@pages/mascot/hook";
import { OptionGroup } from "@pages/mascot/styles";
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
            <OptionGroup>
              <Typography variant="subtitle2" id="export-variant-label">
                Versão
              </Typography>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={exportOptions.variant}
                onChange={(_, value) => handleExportChange("variant", value)}
                aria-labelledby="export-variant-label"
              >
                {mascotVariantOptions.map(({ value, label }) => (
                  <ToggleButton key={value} value={value}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </OptionGroup>

            <OptionGroup>
              <Typography variant="subtitle2" id="export-format-label">
                Formato
              </Typography>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={exportOptions.format}
                onChange={(_, value) => handleExportChange("format", value)}
                aria-labelledby="export-format-label"
              >
                {formatOptions.map(({ value, label }) => (
                  <ToggleButton key={value} value={value}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </OptionGroup>

            <OptionGroup>
              <Typography variant="subtitle2" id="export-background-label">
                Fundo
              </Typography>
              <ToggleButtonGroup
                exclusive
                size="small"
                value={exportOptions.background}
                onChange={(_, value) => handleExportChange("background", value)}
                aria-labelledby="export-background-label"
              >
                {mascotBackgroundOptions.map(({ value, label }) => (
                  <ToggleButton key={value} value={value}>
                    {label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </OptionGroup>

            {isPng && (
              <OptionGroup>
                <Typography variant="subtitle2" id="export-width-label">
                  Largura
                </Typography>
                <ToggleButtonGroup
                  exclusive
                  size="small"
                  value={exportOptions.width}
                  onChange={(_, value) => handleExportChange("width", value)}
                  aria-labelledby="export-width-label"
                >
                  {mascotPngWidths.map((width) => (
                    <ToggleButton key={width} value={width}>
                      {width}
                    </ToggleButton>
                  ))}
                </ToggleButtonGroup>
              </OptionGroup>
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
