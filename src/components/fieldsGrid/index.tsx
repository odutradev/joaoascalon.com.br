import { Container } from "./styles";

import type { FieldsGridProps } from "./types";

// Grade de campos dos formulários: sempre 1 coluna no celular; com 2, vira duas a partir do tablet
const FieldsGrid = ({ columns = 2, children }: FieldsGridProps) => <Container $columns={columns}>{children}</Container>;

export default FieldsGrid;
