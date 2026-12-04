import { styled } from "@mui/material/styles";
import { TextField } from "@mui/material";

export const Field = styled(TextField, { shouldForwardProp: (prop) => prop !== "$isLarge" })<{ $isLarge?: boolean }>`
  & input {
    font-variant-numeric: tabular-nums;
    ${({ $isLarge }) => $isLarge && "font-size: 1.75rem; font-weight: 700;"}
  }
`;
