import { Container } from "./styles";

import type { PageSectionProps } from "./types";

// Bloco de página com o espaço padrão até o próximo bloco
const PageSection = ({ children, ...rest }: PageSectionProps) => <Container {...rest}>{children}</Container>;

export default PageSection;
