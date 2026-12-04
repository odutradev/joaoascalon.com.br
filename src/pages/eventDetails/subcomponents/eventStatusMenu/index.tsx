import { useState } from "react";
import { Button, Divider, ListItemIcon, Menu, MenuItem } from "@mui/material";
import { Check, ExpandMore, LockOpenOutlined, LockOutlined } from "@mui/icons-material";

import { eventStatusOptions, openEventStatusOptions } from "@assets/data/eventStatus";
import EventStatusChip from "@components/eventStatusChip";
import ConfirmDialog from "@components/confirmDialog";
import useEventDetailsPage from "@pages/eventDetails/hook";

import type { EventStatusMenuProps } from "./types";
import type { EventStatus } from "@utils/types/models/event";

const EventStatusMenu = ({ onCloseEvent }: EventStatusMenuProps) => {
  const { event, status, isClosed, canManage, handleChangeEventStatus, handleReopenEvent } = useEventDetailsPage();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isReopenOpen, setIsReopenOpen] = useState(false);

  if (!canManage) return <EventStatusChip status={status} />;

  const current = eventStatusOptions.find((option) => option.value === status);

  const handleSelect = (value: EventStatus) => {
    setAnchor(null);
    if (value !== status) handleChangeEventStatus(value);
  };

  const handleCloseEvent = () => {
    setAnchor(null);
    onCloseEvent();
  };

  const handleAskReopen = () => {
    setAnchor(null);
    setIsReopenOpen(true);
  };

  const reopenMessage =
    event?.data.closure?.mode === "cash"
      ? "O evento volta para fechamento e a entrada enviada ao caixa é excluída, para você ajustar e encerrar de novo."
      : "O evento volta para fechamento, para você ajustar e encerrar de novo.";

  return (
    <>
      <Button
        variant="outlined"
        size="small"
        color={current?.color === "default" ? "inherit" : current?.color}
        endIcon={<ExpandMore />}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-haspopup="menu"
        aria-label={`Situação do evento: ${current?.label ?? ""}`}
      >
        {current?.label}
      </Button>
      <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        {isClosed
          ? [
              <MenuItem key="reopen" onClick={handleAskReopen}>
                <ListItemIcon>
                  <LockOpenOutlined fontSize="small" />
                </ListItemIcon>
                Reabrir evento
              </MenuItem>
            ]
          : [
              ...openEventStatusOptions.map((option) => (
                <MenuItem key={option.value} selected={option.value === status} onClick={() => handleSelect(option.value)}>
                  <ListItemIcon>{option.value === status && <Check fontSize="small" />}</ListItemIcon>
                  {option.label}
                </MenuItem>
              )),
              <Divider key="divider" />,
              <MenuItem key="close" onClick={handleCloseEvent}>
                <ListItemIcon>
                  <LockOutlined fontSize="small" />
                </ListItemIcon>
                Encerrar evento
              </MenuItem>
            ]}
      </Menu>

      <ConfirmDialog
        open={isReopenOpen}
        title="Reabrir evento"
        message={reopenMessage}
        confirmText="Reabrir"
        onConfirm={handleReopenEvent}
        onClose={() => setIsReopenOpen(false)}
      />
    </>
  );
};

export default EventStatusMenu;
