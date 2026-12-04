import { styled } from "@mui/material/styles";

import type { ToolbarProps } from "./types";

export const Container = styled("div", {
  shouldForwardProp: (prop) => prop !== "$rowFrom"
})<{ $rowFrom: NonNullable<ToolbarProps["rowFrom"]> }>`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme, $rowFrom }) => theme.breakpoints.up($rowFrom)} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;
