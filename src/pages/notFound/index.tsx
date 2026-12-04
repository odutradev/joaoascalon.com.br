import Errors from "@components/errors";
import useNotFoundPage from "./hook";
import { Container } from "./styles";

const NotFound = () => {
  const { handleGoBack } = useNotFoundPage();

  return (
    <Container>
      <Errors title="Página não encontrada" message="O endereço que você abriu não existe." onRetry={handleGoBack} />
    </Container>
  );
};

export default NotFound;
