import { Typography } from "@mui/material";
import { ContentCopyOutlined } from "@mui/icons-material";

import SectionHeader from "@components/sectionHeader";
import useMascotPage from "@pages/mascot/hook";
import { ColorButton, Grid, HexRow, Info, Swatch } from "./styles";

const ColorsSection = () => {
  const { colors, handleCopyColor } = useMascotPage();

  return (
    <section aria-labelledby="mascot-colors-title">
      <SectionHeader id="mascot-colors-title" title="Cores" />
      <Typography variant="body2" color="text.secondary" mb={1.5}>
        Toque numa cor para copiar o código.
      </Typography>
      <Grid>
        {colors.map((color) => (
          <li key={color.hex}>
            <ColorButton onClick={() => handleCopyColor(color)} aria-label={`Copiar ${color.name}, ${color.hex}`}>
              <Swatch $color={color.hex} aria-hidden />
              <Info>
                <Typography fontWeight={600} component="span">
                  {color.name}
                </Typography>
                <HexRow>
                  {color.hex}
                  <ContentCopyOutlined sx={{ fontSize: 14 }} aria-hidden />
                </HexRow>
                <Typography variant="caption" color="text.secondary" component="span">
                  {color.usage}
                </Typography>
              </Info>
            </ColorButton>
          </li>
        ))}
      </Grid>
    </section>
  );
};

export default ColorsSection;
