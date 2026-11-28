import { Button, Typography } from "@mui/material";
import { ErrorOutline } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { Actions, Container, IconCircle } from "./styles";

import type { ErrorProps } from "./types";

const Errors = ({ title = "Algo deu errado", message = "Não foi possível carregar esta página.", onRetry }: ErrorProps) => {
  const navigate = useNavigate();

  const handleRetry = () => (onRetry ? onRetry() : window.location.reload());

  return (
    <Container role="alert">
      <IconCircle>
        <ErrorOutline />
      </IconCircle>
      <Typography variant="h5" component="h1">
        {title}
      </Typography>
      <Typography color="text.secondary" maxWidth={420}>
        {message}
      </Typography>
      <Actions>
        <Button variant="outlined" onClick={() => navigate("/home")}>
          Ir para o início
        </Button>
        <Button variant="contained" onClick={handleRetry}>
          Tentar de novo
        </Button>
      </Actions>
    </Container>
  );
};

export default Errors;
