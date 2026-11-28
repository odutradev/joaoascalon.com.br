import axios from "axios";

// Códigos de erro do KV do PocketRun traduzidos para o usuário
const kvErrorMessages: Record<string, string> = {
  missing_access_token: "Token de acesso não configurado",
  invalid_access_token: "Token de acesso inválido ou revogado",
  expired_access_token: "Token de acesso expirado",
  origin_not_allowed: "Este site não tem permissão para acessar os dados",
  forbidden_operation: "Você não tem permissão para esta ação",
  role_not_found: "Cargo do token não encontrado",
  document_not_found: "Registro não encontrado",
  invalid_document_id: "Registro não encontrado",
  validation_failed: "Dados inválidos",
  invalid_body: "Dados inválidos ou grandes demais",
  invalid_import: "Arquivo de importação inválido",
  too_many_items: "Arquivo com itens demais para importar",
  collection_full: "Limite de registros atingido",
  invalid_filter: "Filtro inválido",
  internal_error: "Erro no servidor, tente de novo em instantes"
};

export const manageActionError = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    if (!error.response) return { error: "Sem conexão com o servidor" };
    const code = error.response.data?.error;
    return { error: (typeof code === "string" && kvErrorMessages[code]) || code || "Erro desconhecido" };
  }
  if (error instanceof Error) return { error: error.message };
  return { error: "Erro na requisição" };
};
