import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Alert, IconButton, ListItemIcon, Menu, MenuItem, Typography } from "@mui/material";
import { DarkModeOutlined, InstallMobileOutlined, LightModeOutlined, Logout, MoreHoriz } from "@mui/icons-material";

import { navigationItems } from "@assets/data/navigation";
import defaultConfig from "@assets/config/default";
import Mascot from "@components/mascot";
import useSystemStore from "@stores/system";
import useAuthStore from "@stores/auth";
import useCategories from "@hooks/useCategories";
import usePwaInstall from "@hooks/usePwaInstall";
import useOnlineStatus from "@hooks/useOnlineStatus";
import InstallGuideDialog from "@components/installGuideDialog";
import {
  BottomNav,
  BottomNavLink,
  Brand,
  BrandMark,
  Content,
  Main,
  MobileTopBar,
  Root,
  Sidebar,
  SidebarAction,
  SidebarFooter,
  SidebarGroupLabel,
  SidebarLink,
  SidebarNav
} from "./styles";

import type { MouseEvent } from "react";

const AppLayout = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { logout, isAdmin } = useAuthStore();
  const theme = useSystemStore((store) => store.system.theme);
  const updateSystem = useSystemStore((store) => store.updateSystem);

  const { loadCategories } = useCategories();
  const { canInstall, isGuideOpen, handleInstall, handleCloseGuide } = usePwaInstall();
  const isOnline = useOnlineStatus();

  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const items = navigationItems.filter((item) => !item.requiredRole || (item.requiredRole === "admin" && isAdmin()));
  const mobileItems = items.filter((item) => !item.requiredRole);
  const restrictedItems = items.filter((item) => item.requiredRole);
  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);
  const roleLabel = isAdmin() ? "Administrador" : "Somente leitura";

  const handleToggleTheme = () => updateSystem({ theme: theme === "dark" ? "light" : "dark" });

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  const handleOpenMenu = (event: MouseEvent<HTMLElement>) => setMenuAnchor(event.currentTarget);

  const handleMenuInstall = () => {
    setMenuAnchor(null);
    handleInstall();
  };

  const handleMenuNavigate = (path: string) => {
    setMenuAnchor(null);
    navigate(path);
  };

  const themeIcon = theme === "dark" ? <LightModeOutlined fontSize="small" /> : <DarkModeOutlined fontSize="small" />;
  const themeLabel = theme === "dark" ? "Tema claro" : "Tema escuro";

  return (
    <Root>
      <Sidebar aria-label="Menu lateral">
        <Brand>
          <BrandMark aria-hidden>
            <Mascot variant="badge" size={32} decorative />
          </BrandMark>
          <div>
            <Typography fontWeight={700} lineHeight={1.2}>
              {defaultConfig.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {roleLabel}
            </Typography>
          </div>
        </Brand>

        <SidebarNav>
          {mobileItems.map(({ label, path, icon: Icon }) => (
            <SidebarLink key={path} to={path} aria-current={isActive(path) ? "page" : undefined}>
              <Icon fontSize="small" />
              {label}
            </SidebarLink>
          ))}
          {restrictedItems.length > 0 && <SidebarGroupLabel>Administração</SidebarGroupLabel>}
          {restrictedItems.map(({ label, path, icon: Icon }) => (
            <SidebarLink key={path} to={path} aria-current={isActive(path) ? "page" : undefined}>
              <Icon fontSize="small" />
              {label}
            </SidebarLink>
          ))}
        </SidebarNav>

        <SidebarFooter>
          {canInstall && (
            <SidebarAction type="button" onClick={handleInstall}>
              <InstallMobileOutlined fontSize="small" />
              Instalar app
            </SidebarAction>
          )}
          <SidebarAction type="button" onClick={handleToggleTheme}>
            {themeIcon}
            {themeLabel}
          </SidebarAction>
          <SidebarAction type="button" onClick={handleLogout}>
            <Logout fontSize="small" />
            Sair
          </SidebarAction>
        </SidebarFooter>
      </Sidebar>

      <Main>
        <MobileTopBar>
          <Brand>
            <BrandMark aria-hidden>
              <Mascot variant="badge" size={28} decorative />
            </BrandMark>
            <Typography fontWeight={700}>{defaultConfig.title}</Typography>
          </Brand>
          <IconButton onClick={handleOpenMenu} aria-label="Mais opções" aria-haspopup="menu">
            <MoreHoriz />
          </IconButton>
        </MobileTopBar>

        <Content>
          {!isOnline && (
            <Alert severity="warning" variant="outlined" sx={{ mb: 2.5 }}>
              Você está offline. Os dados mostrados podem estar desatualizados e as alterações não serão salvas.
            </Alert>
          )}
          <Outlet />
        </Content>
      </Main>

      <BottomNav aria-label="Menu inferior">
        {mobileItems.map(({ label, path, icon: Icon }) => (
          <BottomNavLink key={path} to={path} aria-current={isActive(path) ? "page" : undefined}>
            <Icon />
            <span>{label}</span>
          </BottomNavLink>
        ))}
      </BottomNav>

      <Menu
        anchorEl={menuAnchor}
        open={!!menuAnchor}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem disabled>
          <Typography variant="caption">{roleLabel}</Typography>
        </MenuItem>
        {restrictedItems.map(({ label, path, icon: Icon }) => (
          <MenuItem key={path} onClick={() => handleMenuNavigate(path)}>
            <ListItemIcon>
              <Icon fontSize="small" />
            </ListItemIcon>
            {label}
          </MenuItem>
        ))}
        {canInstall && (
          <MenuItem onClick={handleMenuInstall}>
            <ListItemIcon>
              <InstallMobileOutlined fontSize="small" />
            </ListItemIcon>
            Instalar app
          </MenuItem>
        )}
        <MenuItem onClick={handleToggleTheme}>
          <ListItemIcon>{themeIcon}</ListItemIcon>
          {themeLabel}
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Sair
        </MenuItem>
      </Menu>

      <InstallGuideDialog open={isGuideOpen} onClose={handleCloseGuide} />
    </Root>
  );
};

export default AppLayout;
