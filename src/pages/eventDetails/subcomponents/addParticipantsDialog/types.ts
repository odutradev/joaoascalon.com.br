export interface AddParticipantsDialogProps {
  open: boolean;
  onClose: () => void;
}

export type AddParticipantsTab = "members" | "external";
