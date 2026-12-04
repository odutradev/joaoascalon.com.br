import { Container } from "./styles";

import type { ToolbarProps } from "./types";

// Filtros e busca acima de listas: empilhados no celular, em linha a partir de "rowFrom"
const Toolbar = ({ rowFrom = "sm", children }: ToolbarProps) => <Container $rowFrom={rowFrom}>{children}</Container>;

export default Toolbar;
