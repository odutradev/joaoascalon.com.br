import { alpha, styled } from "@mui/material/styles";

import { mascotBackgroundColors } from "@assets/data/mascot";
import Surface from "@components/surface";

import type { MascotBackground } from "@utils/types/mascot";

export const Container = styled(Surface)`
  display: grid;
  gap: ${({ theme }) => theme.spacing(2.5)};
  padding: ${({ theme }) => theme.spacing(2.5)};

  ${({ theme }) => theme.breakpoints.up("md")} {
    grid-template-columns: 220px minmax(0, 1fr);
    align-items: start;
    gap: ${({ theme }) => theme.spacing(3)};
  }
`;

// Xadrez para mostrar quando o fundo é transparente
export const Thumb = styled("div", {
  shouldForwardProp: (prop) => prop !== "$background"
})<{ $background: MascotBackground }>`
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme, $background }) =>
    $background === "transparent"
      ? `repeating-conic-gradient(${alpha(theme.palette.text.primary, 0.08)} 0% 25%, transparent 0% 50%) 0 0 / 16px 16px`
      : mascotBackgroundColors[$background]};
`;

export const Options = styled("div")`
  display: grid;
  gap: ${({ theme }) => theme.spacing(2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const Footer = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-top: ${({ theme }) => theme.spacing(2.5)};
  padding-top: ${({ theme }) => theme.spacing(2)};
  border-top: 1px solid ${({ theme }) => theme.palette.divider};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;
