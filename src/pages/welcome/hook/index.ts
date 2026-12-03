import { useNavigate } from "react-router-dom";

import { mascotName } from "@assets/data/mascot";
import useAuthStore from "@stores/auth";

import type { UseWelcomePage } from "./types";

const useWelcomePage = (): UseWelcomePage => {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((store) => store.auth.isAuthenticated);

  // Quem ainda não entrou passa pelo PIN antes do caixa
  const handleGoToCash = () => navigate(isAuthenticated ? "/cash-management" : "/signin");

  return { title: mascotName, handleGoToCash };
};

export default useWelcomePage;
