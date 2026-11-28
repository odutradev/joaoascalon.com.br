import { Typography } from "@mui/material";
import { InboxOutlined } from "@mui/icons-material";

import { Container, IconCircle } from "./styles";

import type { EmptyStateProps } from "./types";

const EmptyState = ({ icon: Icon = InboxOutlined, title, description, action }: EmptyStateProps) => (
  <Container>
    <IconCircle>
      <Icon />
    </IconCircle>
    <Typography fontWeight={600}>{title}</Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" maxWidth={360}>
        {description}
      </Typography>
    )}
    {action}
  </Container>
);

export default EmptyState;
