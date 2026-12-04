import { Container } from "./styles";

import type { ToolbarProps } from "./types";

const Toolbar = ({ rowFrom = "sm", children }: ToolbarProps) => <Container $rowFrom={rowFrom}>{children}</Container>;

export default Toolbar;
