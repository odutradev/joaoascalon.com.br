import type { HTMLAttributes, ReactNode } from "react";

export interface ListCardProps extends HTMLAttributes<HTMLUListElement> {
  children: ReactNode;
}
