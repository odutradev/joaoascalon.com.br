import { Typography } from "@mui/material";

import SectionHeader from "@components/sectionHeader";
import OptionGroup from "@components/optionGroup";
import Mascot from "@components/mascot";
import { mascotAnimationOptions, mascotVariantOptions } from "@assets/data/mascot";
import useMascotPage from "@pages/mascot/hook";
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
          <OptionGroup
            label="Versão"
            value={preview.variant}
            options={mascotVariantOptions}
            onChange={(value) => handlePreviewChange("variant", value)}
          />

          <OptionGroup
            label="Animação"
            value={preview.animation}
            options={mascotAnimationOptions}
            onChange={(value) => handlePreviewChange("animation", value)}
          />

          <OptionGroup
            label="Fundo"
            value={preview.background}
            options={backgroundOptions}
            onChange={(value) => handlePreviewChange("background", value)}
          />

          <Typography variant="body2" color="text.secondary">
            As animações respeitam a opção de reduzir movimento do sistema.
          </Typography>
        </Controls>
      </Container>
    </section>
  );
};

export default ShowcaseSection;
