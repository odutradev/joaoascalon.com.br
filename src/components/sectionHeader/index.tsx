import { Typography } from "@mui/material";

import { Container } from "./styles";

import type { SectionHeaderProps } from "./types";

const SectionHeader = ({ id, title, action }: SectionHeaderProps) => (
  <Container>
    <Typography id={id} variant="h6" component="h2">
      {title}
    </Typography>
    {action}
  </Container>
);

export default SectionHeader;
