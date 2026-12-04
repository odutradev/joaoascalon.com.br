import { ArrowForward } from "@mui/icons-material";

import useWelcomePage from "./hook";
import { CashButton, Container, HeroMascot, Overline, Stage, Title } from "./styles";

const WelcomePage = () => {
  const { title, handleGoToCash } = useWelcomePage();

  return (
    <Container>
      <Stage>
        <HeroMascot animation="wave" decorative />
      </Stage>
      <Overline>Mascote do clã</Overline>
      <Title>{title}</Title>
      <CashButton variant="contained" size="large" endIcon={<ArrowForward />} onClick={handleGoToCash}>
        Ir para o caixa
      </CashButton>
    </Container>
  );
};

export default WelcomePage;
