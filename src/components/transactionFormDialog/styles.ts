import { styled } from "@mui/material/styles";
import { TextField } from "@mui/material";

export const Fields = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(2)};
  padding-top: ${({ theme }) => theme.spacing(1)};
`;

export const AmountField = styled(TextField)`
  & input {
    font-size: 1.75rem;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`;

export const CategoryChips = styled("div")`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing(1)};
`;

export const Row = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    flex-direction: row;
    align-items: flex-start;
    gap: ${({ theme }) => theme.spacing(2)};

    & .MuiFormControlLabel-root {
      min-height: 56px;
    }
  }
`;
