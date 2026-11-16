import type { ZodError } from "zod";

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

// Converte os erros do Zod em um mapa campo -> primeira mensagem, para exibir nos inputs
export const getFieldErrors = <T>(error: ZodError): FieldErrors<T> => {
  const fieldErrors: FieldErrors<T> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as keyof T | undefined;
    if (field !== undefined && !fieldErrors[field]) fieldErrors[field] = issue.message;
  }
  return fieldErrors;
};
