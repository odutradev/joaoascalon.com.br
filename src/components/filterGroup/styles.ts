import { ToggleButtonGroup } from "@mui/material";
import { styled } from "@mui/material/styles";

export const Group = styled(ToggleButtonGroup)`
  overflow-x: auto;
  scrollbar-width: none;
  flex-shrink: 0;
  max-width: 100%;
  gap: ${({ theme }) => theme.spacing(0.5)};

  & .MuiToggleButtonGroup-grouped {
    border: 1px solid ${({ theme }) => theme.palette.divider};
    border-radius: 999px !important;
    margin: 0 !important;
    padding: ${({ theme }) => theme.spacing(0.5, 1.5)};
    white-space: nowrap;
  }

  & .count {
    margin-left: ${({ theme }) => theme.spacing(0.75)};
    color: ${({ theme }) => theme.palette.text.secondary};
    font-weight: 500;
  }
`;
