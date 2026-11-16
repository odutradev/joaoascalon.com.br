import type { KvRecord } from "@utils/types/action";

// Só o nome é obrigatório; os demais podem vir vazios ("") ou ausentes
export interface Member {
  name: string;
  cpf?: string;
  birthDate?: string;
  scoutRegistration?: string;
}

export type MemberRecord = KvRecord<Member>;
