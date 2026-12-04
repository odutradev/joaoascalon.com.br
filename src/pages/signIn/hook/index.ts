import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { validatePin } from "@utils/constants/pins";
import useAuthStore from "@stores/auth";

import type { UseSignInPage } from "./types";

const useSignInPage = (): UseSignInPage => {
  const navigate = useNavigate();
  const { auth, login } = useAuthStore();
  const [hasError, setHasError] = useState(false);

  const handlePinComplete = (pin: string) => {
    const role = validatePin(pin);
    if (!role) {
      setHasError(true);
      return;
    }
    login(role);
    navigate("/home", { replace: true });
  };

  const handlePinChange = () => setHasError(false);

  return { isAuthenticated: auth.isAuthenticated, hasError, handlePinComplete, handlePinChange };
};

export default useSignInPage;
