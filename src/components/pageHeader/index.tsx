import { Button, Typography } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { Actions, Container, TitleContainer } from "./styles";

import type { PageHeaderProps } from "./types";

const PageHeader = ({ title, subtitle, backTo = "/home", actions }: PageHeaderProps) => {
  const navigate = useNavigate();

  const handleBack = () => navigate(backTo);

  return (
    <Container>
      <Button variant="text" startIcon={<ArrowBack />} onClick={handleBack} sx={{ alignSelf: "flex-start" }}>
        Voltar
      </Button>
      <TitleContainer>
        <div>
          <Typography variant="h5" component="h1" fontWeight={700}>
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </div>
        {actions && <Actions>{actions}</Actions>}
      </TitleContainer>
    </Container>
  );
};

export default PageHeader;
