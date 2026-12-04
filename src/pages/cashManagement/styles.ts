import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";

export const MonthSwitcher = styled("div")`
  display: flex;
  align-items: center;
`;

export const MonthLabel = styled("p")`
  margin: 0;
  min-width: 112px;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    min-width: 140px;
  }
`;

export const NewButton = styled(Button)`
  display: none;

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: inline-flex;
  }
`;

export const MobileFab = styled("div")`
  position: fixed;
  right: ${({ theme }) => theme.spacing(2)};
  bottom: calc(${({ theme }) => theme.spacing(10)} + env(safe-area-inset-bottom));
  z-index: ${({ theme }) => theme.zIndex.speedDial};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: none;
  }
`;
