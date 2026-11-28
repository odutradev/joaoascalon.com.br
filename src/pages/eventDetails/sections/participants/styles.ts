import { styled } from "@mui/material/styles";
import { ToggleButtonGroup } from "@mui/material";

export const Toolbar = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up("lg")} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

export const ToolbarActions = styled("div")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`;

export const FilterGroup = styled(ToggleButtonGroup)`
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

export const RowActions = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(0.5)};
  width: 100%;
  padding-left: 48px;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    width: auto;
    padding-left: 0;
  }
`;

export const StatusGroup = styled(ToggleButtonGroup)`
  & .MuiToggleButton-root {
    padding: ${({ theme }) => theme.spacing(0.375, 1.25)};
    font-size: 0.8125rem;
  }
`;
