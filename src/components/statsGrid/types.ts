import type { ReactNode } from "react";

export interface StatsGridProps {
  columns?: 3 | 4 | 5;
  gutterBottom?: boolean;
  children?: ReactNode;
}

export interface StatsGridStyleProps {
  $columns: 3 | 4 | 5;
  $gutterBottom: boolean;
}
