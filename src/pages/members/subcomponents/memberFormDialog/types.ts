import type { MemberFormData } from "@utils/validations/member";
import type { Member } from "@utils/types/models/member";

export interface MemberFormDialogProps {
  open: boolean;
  initialValues?: Member;
  onClose: () => void;
  onSubmit: (data: MemberFormData) => Promise<void>;
  onDelete?: () => void;
}

export interface MemberFormState {
  name: string;
  cpf: string;
  birthDate: string;
  scoutRegistration: string;
}
