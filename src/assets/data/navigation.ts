import { AccountBalanceWalletOutlined, CategoryOutlined, EventOutlined, GroupsOutlined, HomeOutlined, StorageOutlined } from "@mui/icons-material";

import type { SvgIconComponent } from "@mui/icons-material";
import type { UserRole } from "@utils/constants/pins";

export interface NavigationItem {
  label: string;
  path: string;
  icon: SvgIconComponent;
  requiredRole?: UserRole;
}

export const navigationItems: NavigationItem[] = [
  { label: "Início", path: "/home", icon: HomeOutlined },
  { label: "Caixa", path: "/cash-management", icon: AccountBalanceWalletOutlined },
  { label: "Eventos", path: "/events", icon: EventOutlined },
  { label: "Pessoas", path: "/members", icon: GroupsOutlined },
  { label: "Categorias", path: "/categories", icon: CategoryOutlined, requiredRole: "admin" },
  { label: "Dados", path: "/data-management", icon: StorageOutlined, requiredRole: "admin" }
];
