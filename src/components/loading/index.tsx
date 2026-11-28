import { CircularProgress } from "@mui/material";

import { Container } from "./styles";

import type { LoadingProps } from "./types";

const Loading = ({ fullScreen = false }: LoadingProps) => (
  <Container $fullScreen={fullScreen} role="status" aria-label="Carregando">
    <CircularProgress size={28} thickness={5} />
  </Container>
);

export default Loading;
