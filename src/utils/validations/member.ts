import { z } from "zod";

import { isValidCpf, onlyDigits } from "@utils/functions/cpf";

// Registro escoteiro: 6 dígitos, ex: 869824
export const scoutRegistrationPattern = /^\d{6}$/;

// Só o nome é obrigatório. Campos opcionais vazios seguem como "" para que,
// ao editar, apagar um valor também apague no servidor.
const isEmpty = (value: string) => value === "";

export const memberSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Nome deve ter pelo menos 3 caracteres")
    .max(120, "Nome deve ter no máximo 120 caracteres"),
  cpf: z
    .string()
    .transform(onlyDigits)
    .refine((value) => isEmpty(value) || isValidCpf(value), "CPF inválido"),
  birthDate: z
    .string()
    .refine((value) => isEmpty(value) || !Number.isNaN(new Date(value).getTime()), "Data inválida")
    .refine((value) => isEmpty(value) || new Date(value) <= new Date(), "Data não pode ser no futuro"),
  scoutRegistration: z
    .string()
    .trim()
    .refine((value) => isEmpty(value) || scoutRegistrationPattern.test(value), "Registro deve ter 6 dígitos (ex: 869824)")
});

export type MemberFormInput = z.input<typeof memberSchema>;
export type MemberFormData = z.output<typeof memberSchema>;
