import { alpha, styled } from "@mui/material/styles";

import type { Theme } from "@mui/material/styles";
import type { EventActivityType } from "@utils/types/models/event";

const getToneColor = (theme: Theme, type: EventActivityType | "created") => {
  if (type === "closed" || type === "created" || type === "payment") return theme.palette.success.main;
  if (type === "status" || type === "reopened") return theme.palette.warning.main;
  if (type === "cashbox") return theme.palette.info.main;
  return theme.palette.primary.main;
};

export const ActivityIcon = styled("span", { shouldForwardProp: (prop) => prop !== "$type" })<{ $type: EventActivityType | "created" }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: ${({ theme, $type }) => getToneColor(theme, $type)};
  background: ${({ theme, $type }) => alpha(getToneColor(theme, $type), 0.12)};
`;
