import { styled } from "@mui/material/styles";

export const Content = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  padding-top: ${({ theme }) => theme.spacing(1)};
`;

export const BalanceBox = styled("div")`
  padding: ${({ theme }) => theme.spacing(2)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
`;

export const Options = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};
`;

export const OptionCard = styled("label", { shouldForwardProp: (prop) => prop !== "$isSelected" && prop !== "$isDisabled" })<{
  $isSelected: boolean;
  $isDisabled: boolean;
}>`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spacing(1)};
  padding: ${({ theme }) => theme.spacing(1.5, 2, 1.5, 1)};
  border: 1px solid ${({ theme, $isSelected }) => ($isSelected ? theme.palette.primary.main : theme.palette.divider)};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  cursor: ${({ $isDisabled }) => ($isDisabled ? "default" : "pointer")};
  opacity: ${({ $isDisabled }) => ($isDisabled ? 0.5 : 1)};
  transition: border-color 0.15s;

  & .MuiRadio-root {
    margin-top: ${({ theme }) => theme.spacing(-0.75)};
  }
`;
