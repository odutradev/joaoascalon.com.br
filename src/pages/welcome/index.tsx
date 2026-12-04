import { Button } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";

import useWelcomePage from "./hook";
import { Container, HeroMascot, Title } from "./styles";

const WelcomePage = () => {
  const { title, handleGoToCash } = useWelcomePage();

  return (
    <Container>
      <HeroMascot animation="wave" decorative />
      <Title>{title}</Title>
      <Button variant="contained" size="large" endIcon={<ArrowForward />} onClick={handleGoToCash}>
        Ir para o caixa
      </Button>
    </Container>
  );
};

export default WelcomePage;
