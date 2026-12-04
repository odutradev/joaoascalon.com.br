import { Container } from "./styles";

import type { SurfaceProps } from "./types";

const Surface = ({ padded = false, children, ...rest }: SurfaceProps) => (
  <Container $padded={padded} {...rest}>
    {children}
  </Container>
);

export default Surface;
