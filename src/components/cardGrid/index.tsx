import { Container } from "./styles";

import type { CardGridProps } from "./types";

const CardGrid = ({ maxColumns = 3, children }: CardGridProps) => <Container $maxColumns={maxColumns}>{children}</Container>;

export default CardGrid;
