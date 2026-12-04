import type { EventStatus } from "@utils/types/models/event";

export type EventStatusColor = "primary" | "info" | "warning" | "default";

export interface EventStatusOption {
  value: EventStatus;
  label: string;
  color: EventStatusColor;
}

export const eventStatusOptions: EventStatusOption[] = [
  { value: "fundraising", label: "Arrecadando", color: "primary" },
  { value: "running", label: "Em execução", color: "info" },
  { value: "closing", label: "Fechamento", color: "warning" },
  { value: "closed", label: "Encerrado", color: "default" }
];

export const openEventStatusOptions = eventStatusOptions.filter((option) => option.value !== "closed");
