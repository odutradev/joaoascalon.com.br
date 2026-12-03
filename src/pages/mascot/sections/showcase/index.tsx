import { ToggleButton, ToggleButtonGroup, Typography } from "@mui/material";

import SectionHeader from "@components/sectionHeader";
import Mascot from "@components/mascot";
import { mascotAnimationOptions, mascotVariantOptions } from "@assets/data/mascot";
import useMascotPage from "@pages/mascot/hook";
import { OptionGroup } from "@pages/mascot/styles";
import { Container, Controls, Stage } from "./styles";

const backgroundOptions = [
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" }
] as const;

const ShowcaseSection = () => {
  const { preview, handlePreviewChange } = useMascotPage();

  return (
    <section aria-labelledby="mascot-showcase-title">
      <SectionHeader id="mascot-showcase-title" title="Visualizar" />
      <Container>
        <Stage $background={preview.background}>
          <Mascot variant={preview.variant} animation={preview.animation} size={preview.variant === "badge" ? 240 : 220} />
        </Stage>

        <Controls>
          <OptionGroup>
            <Typography variant="subtitle2" id="preview-variant-label">
              Versão
            </Typography>
            <ToggleButtonGroup
              exclusive
              size="small"
              value={preview.variant}
              onChange={(_, value) => handlePreviewChange("variant", value)}
              aria-labelledby="preview-variant-label"
            >
              {mascotVariantOptions.map(({ value, label }) => (
                <ToggleButton key={value} value={value}>
                  {label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </OptionGroup>

          <OptionGroup>
            <Typography variant="subtitle2" id="preview-animation-label">
              Animação
            </Typography>
            <ToggleButtonGroup
              exclusive
              size="small"
              value={preview.animation}
              onChange={(_, value) => handlePreviewChange("animation", value)}
              aria-labelledby="preview-animation-label"
            >
              {mascotAnimationOptions.map(({ value, label }) => (
                <ToggleButton key={value} value={value}>
                  {label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </OptionGroup>

          <OptionGroup>
            <Typography variant="subtitle2" id="preview-background-label">
              Fundo
            </Typography>
            <ToggleButtonGroup
              exclusive
              size="small"
              value={preview.background}
              onChange={(_, value) => handlePreviewChange("background", value)}
              aria-labelledby="preview-background-label"
            >
              {backgroundOptions.map(({ value, label }) => (
                <ToggleButton key={value} value={value}>
                  {label}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </OptionGroup>

          <Typography variant="body2" color="text.secondary">
            As animações respeitam a opção de reduzir movimento do sistema.
          </Typography>
        </Controls>
      </Container>
    </section>
  );
};

export default ShowcaseSection;
