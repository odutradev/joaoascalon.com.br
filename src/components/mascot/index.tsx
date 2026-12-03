import FullBodySvg from "@assets/images/mascot/joaoAscalon.svg?react";
import BadgeSvg from "@assets/images/mascot/joaoAscalonBadge.svg?react";
import { mascotAspectRatios, mascotName, mascotSizes } from "@assets/data/mascot";
import { Root } from "./styles";

import type { MascotProps } from "./types";

const Mascot = ({
  variant = "full",
  size = "md",
  animation = "none",
  label = `${mascotName}, mascote do clã`,
  decorative = false,
  className
}: MascotProps) => {
  const Svg = variant === "badge" ? BadgeSvg : FullBodySvg;
  const width = typeof size === "number" ? size : mascotSizes[size];
  const height = Math.round(width * mascotAspectRatios[variant]);

  return (
    <Root className={className} $width={width} $height={height} $animation={animation}>
      <Svg
        aria-labelledby={undefined}
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : label}
        aria-hidden={decorative || undefined}
        focusable="false"
      />
    </Root>
  );
};

export default Mascot;
