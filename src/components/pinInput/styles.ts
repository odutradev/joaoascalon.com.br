import { alpha, styled } from "@mui/material/styles";

export const Container = styled("div")`
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing(1)};
  width: 100%;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    gap: ${({ theme }) => theme.spacing(1.5)};
  }
`;

export const Digit = styled("input", { shouldForwardProp: (prop) => !String(prop).startsWith("$") })<{
  $hasError: boolean;
  $isFilled: boolean;
}>`
  width: 52px;
  height: 60px;
  border-radius: 14px;
  border: 1.5px solid
    ${({ theme, $hasError, $isFilled }) =>
      $hasError ? theme.palette.error.main : $isFilled ? theme.palette.primary.main : theme.palette.divider};
  background: ${({ theme }) => theme.palette.background.paper};
  color: ${({ theme }) => theme.palette.text.primary};
  font: inherit;
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  caret-color: ${({ theme }) => theme.palette.primary.main};
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;

  &:focus {
    border-color: ${({ theme }) => theme.palette.primary.main};
    box-shadow: 0 0 0 4px ${({ theme }) => alpha(theme.palette.primary.main, 0.15)};
  }
`;
