import { useNavigate } from "react-router-dom";

import { mascotName } from "@assets/data/mascot";
import defaultConfig from "@assets/config/default";
import useAuthStore from "@stores/auth";

import type { UseWelcomePage } from "./types";

const useWelcomePage = (): UseWelcomePage => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((store) => store.auth.isAuthenticated);

  const handleGoToCash = () => navigate(isAuthenticated ? "/cash-management" : "/signin");

  return {
    title: mascotName,
    version: defaultConfig.version,
    actionLabel: isAuthenticated ? "Ir para o caixa" : "Entrar",
    handleGoToCash
  };
};

export default useWelcomePage;
