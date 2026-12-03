import { Button, Typography } from "@mui/material";
import { AccountBalanceWalletOutlined } from "@mui/icons-material";

import useWelcomePage from "./hook";
import { Container, HeroMascot } from "./styles";

const WelcomePage = () => {
  const { title, handleGoToCash } = useWelcomePage();

  return (
    <Container>
      <HeroMascot animation="wave" decorative />
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Button variant="contained" size="large" startIcon={<AccountBalanceWalletOutlined />} onClick={handleGoToCash}>
        Ir para o caixa
      </Button>
    </Container>
  );
};

export default WelcomePage;
