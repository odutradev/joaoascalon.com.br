import type { MascotAnimation, MascotSize, MascotVariant } from "@utils/types/mascot";

export interface MascotProps {
  variant?: MascotVariant;
  size?: MascotSize | number;
  animation?: MascotAnimation;
  label?: string;
  decorative?: boolean;
  className?: string;
}

export interface MascotRootProps {
  $width: number;
  $height: number;
  $animation: MascotAnimation;
}
