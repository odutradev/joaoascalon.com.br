import { alpha, styled } from "@mui/material/styles";

import type { Theme } from "@mui/material/styles";
import { NavLink } from "react-router-dom";

const sidebarWidth = 248;

export const Root = styled("div")`
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
`;

export const Sidebar = styled("aside")`
  display: none;

  ${({ theme }) => theme.breakpoints.up("md")} {
    display: flex;
    flex-direction: column;
    position: fixed;
    inset: 0 auto 0 0;
    width: ${sidebarWidth}px;
    padding: ${({ theme }) => theme.spacing(2.5, 1.5)};
    border-right: 1px solid ${({ theme }) => theme.palette.divider};
    background: ${({ theme }) => theme.palette.background.paper};
  }
`;

export const Brand = styled("div")`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(1.25)};
  padding: ${({ theme }) => theme.spacing(0, 1)};
`;

export const BrandMark = styled("span")`
  display: inline-flex;
  flex-shrink: 0;
`;

export const SidebarNav = styled("nav")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  margin-top: ${({ theme }) => theme.spacing(4)};
  flex: 1;
  overflow-y: auto;
`;

export const SidebarGroupLabel = styled("span")`
  margin: ${({ theme }) => theme.spacing(2.5, 1.5, 0.5)};
  color: ${({ theme }) => theme.palette.text.disabled};
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
`;

const navItemStyles = (theme: Theme) => `
  display: flex;
  align-items: center;
  gap: ${theme.spacing(1.5)};
  width: 100%;
  padding: ${theme.spacing(1.125, 1.5)};
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: ${theme.palette.text.secondary};
  font: inherit;
  font-weight: 500;
  font-size: 0.9375rem;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s, color 0.15s;

  &:hover {
    background: ${theme.palette.action.hover};
    color: ${theme.palette.text.primary};
  }
`;

export const SidebarLink = styled(NavLink)`
  ${({ theme }) => navItemStyles(theme)}

  &[aria-current="page"] {
    background: ${({ theme }) => alpha(theme.palette.primary.main, 0.1)};
    color: ${({ theme }) => theme.palette.primary.main};
    font-weight: 600;
  }
`;

export const SidebarFooter = styled("div")`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing(0.5)};
  margin-top: ${({ theme }) => theme.spacing(2)};
  padding-top: ${({ theme }) => theme.spacing(2)};
  border-top: 1px solid ${({ theme }) => theme.palette.divider};
`;

export const SidebarAction = styled("button")`
  ${({ theme }) => navItemStyles(theme)}
`;

export const Main = styled("div")`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;

  ${({ theme }) => theme.breakpoints.up("md")} {
    margin-left: ${sidebarWidth}px;
  }
`;

export const MobileTopBar = styled("header")`
  position: sticky;
  top: 0;
  z-index: ${({ theme }) => theme.zIndex.appBar};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing(1, 1, 1, 2)};
  padding-top: calc(${({ theme }) => theme.spacing(1)} + env(safe-area-inset-top));
  background: ${({ theme }) => alpha(theme.palette.background.default, 0.85)};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.palette.divider};

  ${({ theme }) => theme.breakpoints.up("md")} {
    display: none;
  }
`;

export const Content = styled("main")`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing(2.5, 2, 12)};

  ${({ theme }) => theme.breakpoints.up("sm")} {
    padding: ${({ theme }) => theme.spacing(3, 3, 12)};
  }

  ${({ theme }) => theme.breakpoints.up("md")} {
    padding: ${({ theme }) => theme.spacing(5, 5, 6)};
  }
`;

export const BottomNav = styled("nav")`
  position: fixed;
  inset: auto 0 0 0;
  z-index: ${({ theme }) => theme.zIndex.appBar};
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 1fr;
  padding: ${({ theme }) => theme.spacing(0.75, 0.5)};
  padding-bottom: calc(${({ theme }) => theme.spacing(0.75)} + env(safe-area-inset-bottom));
  background: ${({ theme }) => alpha(theme.palette.background.paper, 0.92)};
  backdrop-filter: blur(12px);
  border-top: 1px solid ${({ theme }) => theme.palette.divider};

  ${({ theme }) => theme.breakpoints.up("md")} {
    display: none;
  }
`;

export const BottomNavLink = styled(NavLink)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing(0.25)};
  padding: ${({ theme }) => theme.spacing(0.75, 0)};
  border-radius: 10px;
  color: ${({ theme }) => theme.palette.text.secondary};
  font-size: 0.6875rem;
  font-weight: 500;
  text-decoration: none;

  &[aria-current="page"] {
    color: ${({ theme }) => theme.palette.primary.main};
    font-weight: 600;
  }
`;
