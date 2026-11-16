import type { ParticipantStatus } from "@utils/types/models/event";

export type StatusColor = "success" | "warning" | "info";

export interface ParticipantStatusOption {
  value: ParticipantStatus;
  label: string;
  pluralLabel: string;
  color: StatusColor;
}

export const participantStatusOptions: ParticipantStatusOption[] = [
  { value: "paid", label: "Pago", pluralLabel: "Pagos", color: "success" },
  { value: "pending", label: "Pendente", pluralLabel: "Pendentes", color: "warning" },
  { value: "exempt", label: "Isento", pluralLabel: "Isentos", color: "info" }
];

export const participantStatusLabels: Record<ParticipantStatus, string> = {
  paid: "Pago",
  pending: "Pendente",
  exempt: "Isento"
};
