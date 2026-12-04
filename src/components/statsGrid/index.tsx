import { Container } from "./styles";

import type { StatsGridProps } from "./types";

// Grade dos StatCards: 2 colunas no celular; "featured" ocupa a linha inteira no celular
const StatsGrid = ({ columns = 3, featured, gutterBottom = false, children }: StatsGridProps) => (
  <Container $columns={columns} $featured={featured} $gutterBottom={gutterBottom}>
    {children}
  </Container>
);

export default StatsGrid;
