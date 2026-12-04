import { IconButton } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { Actions, Container, Title } from "./styles";

import type { PageHeaderProps } from "./types";

const PageHeader = ({ title, backTo, backLabel = "Voltar", actions }: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <Container>
      {backTo && (
        <IconButton edge="start" onClick={() => navigate(backTo)} aria-label={backLabel}>
          <ArrowBack />
        </IconButton>
      )}
      <Title title={title}>{title}</Title>
      {actions && <Actions>{actions}</Actions>}
    </Container>
  );
};

export default PageHeader;
