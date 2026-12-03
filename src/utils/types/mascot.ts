export type MascotVariant = "full" | "badge";

export type MascotAnimation = "none" | "float" | "wave" | "blink";

export type MascotSize = "xs" | "sm" | "md" | "lg" | "xl";

export type MascotExportFormat = "svg" | "png";

export type MascotBackground = "transparent" | "light" | "dark";

export interface MascotColor {
  name: string;
  hex: string;
  usage: string;
}
