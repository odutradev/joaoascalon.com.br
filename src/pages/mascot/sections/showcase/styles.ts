import { styled } from "@mui/material/styles";

import { mascotBackgroundColors } from "@assets/data/mascot";
import Surface from "@components/surface";

import type { MascotPreviewOptions } from "@pages/mascot/hook/types";

export const Container = styled(Surface)`
  display: grid;
  overflow: hidden;

  ${({ theme }) => theme.breakpoints.up("md")} {
    grid-template-columns: minmax(0, 1fr) 320px;
  }
`;

export const Stage = styled("div", {
  shouldForwardProp: (prop) => prop !== "$background"
})<{ $background: MascotPreviewOptions["background"] }>`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
  padding: ${({ theme }) => theme.spacing(4, 2)};
  background: ${({ $background }) => mascotBackgroundColors[$background]};
  transition: background-color 0.2s;

  ${({ theme }) => theme.breakpoints.up("md")} {
    min-height: 420px;
  }
`;

export const Controls = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2.5)};
  padding: ${({ theme }) => theme.spacing(2.5)};
  border-top: 1px solid ${({ theme }) => theme.palette.divider};

  ${({ theme }) => theme.breakpoints.up("md")} {
    border-top: none;
    border-left: 1px solid ${({ theme }) => theme.palette.divider};
  }
`;
