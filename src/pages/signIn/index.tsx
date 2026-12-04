import { Navigate } from "react-router-dom";
import { Typography } from "@mui/material";

import defaultConfig from "@assets/config/default";
import PinInput from "@components/pinInput";
import Mascot from "@components/mascot";
import useSignInPage from "./hook";
import { Card, Container, Footer } from "./styles";

const SignIn = () => {
  const { isAuthenticated, hasError, handlePinComplete, handlePinChange } = useSignInPage();

  if (isAuthenticated) return <Navigate to="/home" replace />;

  return (
    <Container>
      <Card>
        <Mascot variant="badge" size={72} decorative />
        <div>
          <Typography variant="h4" component="h1" textAlign="center">
            {defaultConfig.title}
          </Typography>
          <Typography color="text.secondary" textAlign="center" mt={0.5}>
            Digite seu PIN para entrar
          </Typography>
        </div>
        <PinInput onComplete={handlePinComplete} onChange={handlePinChange} error={hasError} />
        <Typography variant="body2" color="error" minHeight={20} role="alert">
          {hasError ? "PIN incorreto. Tente de novo." : ""}
        </Typography>
      </Card>
      <Footer variant="caption" color="text.secondary">
        v{defaultConfig.version}
      </Footer>
    </Container>
  );
};

export default SignIn;
