import { styled } from "@mui/material/styles";

export const Container = styled("div", {
  shouldForwardProp: (prop) => prop !== "$maxColumns"
})<{ $maxColumns: 2 | 3 }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${({ theme }) => theme.breakpoints.up("lg")} {
    grid-template-columns: repeat(${({ $maxColumns }) => $maxColumns}, minmax(0, 1fr));
  }
`;
