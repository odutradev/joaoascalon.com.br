import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";

import defaultConfig from "@assets/config/default";
import { validatePin } from "@utils/constants/pins";
import PinInput from "@components/pinInput";
import Mascot from "@components/mascot";
import useAuthStore from "@stores/auth";
import { Card, Container, Footer } from "./styles";

const SignIn = () => {
  const navigate = useNavigate();
  const { auth, login } = useAuthStore();
  const [hasError, setHasError] = useState(false);

  if (auth.isAuthenticated) return <Navigate to="/home" replace />;

  const handlePinComplete = (pin: string) => {
    const role = validatePin(pin);
    if (!role) {
      setHasError(true);
      return;
    }
    login(role);
    navigate("/home", { replace: true });
  };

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
        <PinInput onComplete={handlePinComplete} onChange={() => setHasError(false)} error={hasError} />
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
