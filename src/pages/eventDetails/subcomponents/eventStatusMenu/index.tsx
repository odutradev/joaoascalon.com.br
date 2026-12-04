import { useState } from "react";
import { Button, Divider, ListItemIcon, Menu, MenuItem } from "@mui/material";
import { Check, ExpandMore, LockOutlined } from "@mui/icons-material";

import { eventStatusOptions, openEventStatusOptions } from "@assets/data/eventStatus";
import EventStatusChip from "@components/eventStatusChip";
import useEventDetailsPage from "@pages/eventDetails/hook";

import type { EventStatusMenuProps } from "./types";
import type { EventStatus } from "@utils/types/models/event";

const EventStatusMenu = ({ onCloseEvent }: EventStatusMenuProps) => {
  const { status, isClosed, canManage, handleChangeEventStatus } = useEventDetailsPage();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  if (!canManage || isClosed) return <EventStatusChip status={status} />;

  const current = eventStatusOptions.find((option) => option.value === status);

  const handleSelect = (value: EventStatus) => {
    setAnchor(null);
    if (value !== status) handleChangeEventStatus(value);
  };

  const handleCloseEvent = () => {
    setAnchor(null);
    onCloseEvent();
  };

  return (
    <>
      <Button
        variant="outlined"
        color={current?.color === "default" ? "inherit" : current?.color}
        endIcon={<ExpandMore />}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-haspopup="menu"
        aria-label={`Situação do evento: ${current?.label ?? ""}`}
      >
        {current?.label}
      </Button>
      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        {openEventStatusOptions.map((option) => (
          <MenuItem key={option.value} selected={option.value === status} onClick={() => handleSelect(option.value)}>
            <ListItemIcon>{option.value === status && <Check fontSize="small" />}</ListItemIcon>
            {option.label}
          </MenuItem>
        ))}
        <Divider />
        <MenuItem onClick={handleCloseEvent}>
          <ListItemIcon>
            <LockOutlined fontSize="small" />
          </ListItemIcon>
          Encerrar evento
        </MenuItem>
      </Menu>
    </>
  );
};

export default EventStatusMenu;
