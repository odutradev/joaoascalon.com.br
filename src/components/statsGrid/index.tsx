import { Container } from "./styles";

import type { StatsGridProps } from "./types";

const StatsGrid = ({ columns = 3, featured, gutterBottom = false, children }: StatsGridProps) => (
  <Container $columns={columns} $featured={featured} $gutterBottom={gutterBottom}>
    {children}
  </Container>
);

export default StatsGrid;
