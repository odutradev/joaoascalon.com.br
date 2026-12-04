import { styled } from "@mui/material/styles";

import type { StatsGridStyleProps } from "./types";

export const Container = styled("div", {
  shouldForwardProp: (prop) => !String(prop).startsWith("$")
})<StatsGridStyleProps>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme, $gutterBottom }) => ($gutterBottom ? theme.spacing(4) : 0)};

  ${({ theme, $columns }) => theme.breakpoints.up($columns >= 4 ? "md" : "sm")} {
    grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  }
`;
