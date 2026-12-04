import { Container } from "./styles";

import type { PageSectionProps } from "./types";

const PageSection = ({ children, ...rest }: PageSectionProps) => <Container {...rest}>{children}</Container>;

export default PageSection;
