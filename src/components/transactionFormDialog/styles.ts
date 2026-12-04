import { styled } from "@mui/material/styles";
import { Button, FormControlLabel } from "@mui/material";

import MoneyField from "@components/moneyField";

export const Fields = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  padding-top: ${({ theme }) => theme.spacing(1)};
`;

export const AmountField = styled(MoneyField)`
  & input {
    font-size: 1.75rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

export const Row = styled("div")`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing(2)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const StatusField = styled(FormControlLabel)`
  && {
    width: 100%;
    margin: 0;
    justify-content: space-between;
    padding: ${({ theme }) => theme.spacing(1, 1, 1, 2)};
    border: 1px solid ${({ theme }) => theme.palette.divider};
    border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  }
`;

export const DetailsToggle = styled(Button)`
  && {
    width: 100%;
    justify-content: space-between;
    padding: ${({ theme }) => theme.spacing(1.5, 2)};
    color: ${({ theme }) => theme.palette.text.secondary};
    background-color: ${({ theme }) => theme.palette.action.hover};
  }

  & .MuiButton-endIcon {
    transition: transform ${({ theme }) => theme.transitions.duration.short}ms;
  }

  &[aria-expanded="true"] .MuiButton-endIcon {
    transform: rotate(180deg);
  }
`;
