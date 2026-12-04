import type { ReactNode } from "react";

export type StatsGridFeatured = "first" | "last";

export interface StatsGridProps {
  columns?: 3 | 4;
  featured?: StatsGridFeatured;
  gutterBottom?: boolean;
  children?: ReactNode;
}

export interface StatsGridStyleProps {
  $columns: 3 | 4;
  $featured?: StatsGridFeatured;
  $gutterBottom: boolean;
}
