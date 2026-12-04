import { Container } from "./styles";

import type { CardGridProps } from "./types";

// Grade de cartões: 1 coluna no celular, 2 a partir do tablet e até 3 em telas grandes
const CardGrid = ({ maxColumns = 3, children }: CardGridProps) => <Container $maxColumns={maxColumns}>{children}</Container>;

export default CardGrid;
