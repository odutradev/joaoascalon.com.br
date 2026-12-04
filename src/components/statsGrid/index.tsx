import { Container } from "./styles";

import type { StatsGridProps } from "./types";

const StatsGrid = ({ columns = 3, gutterBottom = false, children }: StatsGridProps) => (
  <Container $columns={columns} $gutterBottom={gutterBottom}>
    {children}
  </Container>
);

export default StatsGrid;
