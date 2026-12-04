import { useNavigate } from "react-router-dom";

import type { UseNotFoundPage } from "./types";

const useNotFoundPage = (): UseNotFoundPage => {
  const navigate = useNavigate();

  const handleGoBack = () => navigate(-1);

  return { handleGoBack };
};

export default useNotFoundPage;
