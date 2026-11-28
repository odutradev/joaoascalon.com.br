import { Button, Typography } from "@mui/material";
import { ArrowBackIosNew } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { Actions, Container, TitleRow } from "./styles";

import type { PageHeaderProps } from "./types";

const PageHeader = ({ title, subtitle, backTo, backLabel = "Voltar", actions }: PageHeaderProps) => {
  const navigate = useNavigate();

  return (
    <Container>
      {backTo && (
        <Button
          size="small"
          color="inherit"
          startIcon={<ArrowBackIosNew sx={{ fontSize: "0.75rem !important" }} />}
          onClick={() => navigate(backTo)}
          sx={{ alignSelf: "flex-start", ml: -1.5, color: "text.secondary" }}
        >
          {backLabel}
        </Button>
      )}
      <TitleRow>
        <div>
          <Typography variant="h4" component="h1">
            {title}
          </Typography>
          {subtitle && (
            <Typography color="text.secondary" mt={0.5}>
              {subtitle}
            </Typography>
          )}
        </div>
        {actions && <Actions>{actions}</Actions>}
      </TitleRow>
    </Container>
  );
};

export default PageHeader;
