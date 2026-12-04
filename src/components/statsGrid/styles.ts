import { styled } from "@mui/material/styles";

import type { StatsGridStyleProps } from "./types";

const featuredSelector = { first: "& > :first-of-type", last: "& > :last-child" };

export const Container = styled("div", {
  shouldForwardProp: (prop) => !String(prop).startsWith("$")
})<StatsGridStyleProps>`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme, $gutterBottom }) => ($gutterBottom ? theme.spacing(4) : 0)};

  ${({ $featured }) => ($featured ? `${featuredSelector[$featured]} { grid-column: 1 / -1; }` : "")}

  ${({ theme, $columns }) => theme.breakpoints.up($columns === 4 ? "md" : "sm")} {
    grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));

    ${({ $featured }) => ($featured ? `${featuredSelector[$featured]} { grid-column: auto; }` : "")}
  }
`;
