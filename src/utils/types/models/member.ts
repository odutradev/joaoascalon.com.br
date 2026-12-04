import type { KvRecord } from "@utils/types/action";

export interface Member {
  name: string;
  cpf?: string;
  birthDate?: string;
  scoutRegistration?: string;
}

export type MemberRecord = KvRecord<Member>;
