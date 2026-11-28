import Errors from "@components/errors";
import { Container } from "./styles";

const NotFound = () => (
  <Container>
    <Errors title="Página não encontrada" message="O endereço que você abriu não existe." onRetry={() => window.history.back()} />
  </Container>
);

export default NotFound;
