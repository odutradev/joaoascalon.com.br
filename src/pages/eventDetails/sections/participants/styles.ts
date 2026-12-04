import { styled } from "@mui/material/styles";
import { ToggleButtonGroup } from "@mui/material";

export const ToolbarActions = styled("div")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1)};
`;

export const RowActions = styled("div")`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing(0.5)};
  width: 100%;
  padding-left: ${({ theme }) => theme.spacing(6)};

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
