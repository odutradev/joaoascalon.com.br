import { styled } from "@mui/material/styles";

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

export const MobileFab = styled("div")`
  position: fixed;
  right: ${({ theme }) => theme.spacing(2)};
  bottom: calc(${({ theme }) => theme.spacing(10)} + env(safe-area-inset-bottom));
  z-index: ${({ theme }) => theme.zIndex.speedDial};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    display: none;
  }
`;
