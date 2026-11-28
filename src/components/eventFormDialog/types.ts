import type { EventFormData } from "@utils/validations/event";
import type { ScoutEvent } from "@utils/types/models/event";

export interface EventFormDialogProps {
  open: boolean;
  initialValues?: ScoutEvent;
  onClose: () => void;
  onSubmit: (data: EventFormData) => Promise<void>;
  onDelete?: () => void;
}

export interface EventFormState {
  title: string;
  description: string;
  date: string;
  pricePerPerson: string;
  goal: string;
}
