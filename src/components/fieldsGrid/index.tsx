import { Container } from "./styles";

import type { FieldsGridProps } from "./types";

const FieldsGrid = ({ columns = 2, children }: FieldsGridProps) => <Container $columns={columns}>{children}</Container>;

export default FieldsGrid;
