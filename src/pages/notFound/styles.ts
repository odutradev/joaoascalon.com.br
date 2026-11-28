import { styled } from "@mui/material/styles";

export const Container = styled("main")`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  padding: ${({ theme }) => theme.spacing(0, 2)};
`;
