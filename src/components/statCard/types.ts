import type { SvgIconComponent } from "@mui/icons-material";

export type StatTone = "default" | "success" | "error" | "warning" | "primary";

export interface StatCardProps {
  label: string;
  value: string;
  hint?: string;
  tone?: StatTone;
  icon?: SvgIconComponent;
}
