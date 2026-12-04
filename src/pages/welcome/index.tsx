import { Button } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";

import useWelcomePage from "./hook";
import { Container, Description, Eyebrow, Footer, Hero, HeroMascot, Stage, Text, Title } from "./styles";

const WelcomePage = () => {
  const { title, version, actionLabel, handleGoToCash } = useWelcomePage();

  return (
    <Container>
      <Hero>
        <Stage>
          <HeroMascot animation="wave" decorative />
        </Stage>
        <Text>
          <Eyebrow>Tesouraria do clã</Eyebrow>
          <Title>{title}</Title>
          <Description>Caixa, eventos e participantes em um só lugar.</Description>
          <Button variant="contained" size="large" endIcon={<ArrowForward />} onClick={handleGoToCash}>
            {actionLabel}
          </Button>
        </Text>
      </Hero>
      <Footer>v{version}</Footer>
    </Container>
  );
};

export default WelcomePage;
