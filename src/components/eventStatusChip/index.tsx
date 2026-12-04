import { Chip } from "@mui/material";

import { eventStatusOptions } from "@assets/data/eventStatus";

import type { EventStatusChipProps } from "./types";

const EventStatusChip = ({ status }: EventStatusChipProps) => {
  const option = eventStatusOptions.find((item) => item.value === status);
  if (!option) return null;
  return <Chip size="small" variant="outlined" color={option.color} label={option.label} />;
};

export default EventStatusChip;
