import { styled } from "@mui/material/styles";
import { ToggleButtonGroup } from "@mui/material";

export const MonthSwitcher = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(1)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};
  padding: ${({ theme }) => theme.spacing(0.5)};
  border: 1px solid ${({ theme }) => theme.palette.divider};
  border-radius: ${({ theme }) => theme.shape.borderRadius}px;
  background: ${({ theme }) => theme.palette.background.paper};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: inline-flex;
    gap: ${({ theme }) => theme.spacing(2)};

    & p {
      min-width: 150px;
      text-align: center;
    }
  }
`;

export const StatsGrid = styled("div")`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(4)};

  ${({ theme }) => theme.breakpoints.up("md")} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const Toolbar = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(1.5)};
  margin-bottom: ${({ theme }) => theme.spacing(1.5)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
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

export const MobileFab = styled("div")`
  position: fixed;
  right: ${({ theme }) => theme.spacing(2)};
  bottom: calc(80px + env(safe-area-inset-bottom));
  z-index: ${({ theme }) => theme.zIndex.speedDial};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: none;
  }
`;
