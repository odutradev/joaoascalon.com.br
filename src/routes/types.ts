import type { ReactNode } from "react";

import type { UserRole } from "@utils/constants/pins";

export interface AppRoute {
  path: string;
  element: ReactNode;
  requiredRole?: UserRole;
}
