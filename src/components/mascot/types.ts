import type { MascotAnimation, MascotSize, MascotVariant } from "@utils/types/mascot";

export interface MascotProps {
  /** "full" mostra o corpo inteiro; "badge" é o selo redondo, bom para avatar e logo. */
  variant?: MascotVariant;
  /** Tamanho pronto ("xs" a "xl") ou largura em px; a altura segue a proporção da variante. */
  size?: MascotSize | number;
  animation?: MascotAnimation;
  /** Texto lido por leitores de tela. */
  label?: string;
  /** Use quando o mascote só enfeita e já existe texto ao lado dizendo o mesmo. */
  decorative?: boolean;
  className?: string;
}

export interface MascotRootProps {
  $width: number;
  $height: number;
  $animation: MascotAnimation;
}
