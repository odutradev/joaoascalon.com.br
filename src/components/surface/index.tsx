import { Container } from "./styles";

import type { SurfaceProps } from "./types";

// Cartão base do sistema: borda, cantos e fundo do papel. Padding opcional.
const Surface = ({ padded = false, children, ...rest }: SurfaceProps) => (
  <Container $padded={padded} {...rest}>
    {children}
  </Container>
);

export default Surface;
