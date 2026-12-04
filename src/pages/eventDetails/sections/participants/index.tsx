import { useMemo, useState } from "react";
import {
  Avatar,
  Button,
  Chip,
  IconButton,
  InputAdornment,
  ListItemText,
  Menu,
  MenuItem,
  TextField,
  ToggleButton,
  Tooltip,
  Typography
} from "@mui/material";
import { Close, FileDownloadOutlined, GroupAdd, GroupsOutlined, Search } from "@mui/icons-material";

import { participantStatusOptions } from "@assets/data/participantStatus";
import { ListRow, RowText } from "@components/listCard/styles";
import ConfirmDialog from "@components/confirmDialog";
import EmptyState from "@components/emptyState";
import FilterGroup from "@components/filterGroup";
import ListCard from "@components/listCard";
import Toolbar from "@components/toolbar";
import { formatCurrency, getInitials, normalizeSearch } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import AddParticipantsDialog from "@pages/eventDetails/subcomponents/addParticipantsDialog";
import { RowActions, StatusGroup, ToolbarActions } from "./styles";

import type { MouseEvent } from "react";
import type { ParticipantFilter } from "./types";
import type { ExportMode, ParticipantRow } from "@pages/eventDetails/hook/types";
import type { ParticipantStatus } from "@utils/types/models/event";

const ParticipantsSection = () => {
  const { event, summary, participantRows, canEdit, handleChangeStatus, handleRemoveParticipant, handleExport } = useEventDetailsPage();

  const [filter, setFilter] = useState<ParticipantFilter>("all");
  const [search, setSearch] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [exportAnchor, setExportAnchor] = useState<HTMLElement | null>(null);
  const [removeTarget, setRemoveTarget] = useState<ParticipantRow>();

  const visibleRows = useMemo(() => {
    const term = normalizeSearch(search);
    return participantRows.filter(
      (row) =>
        (filter === "all" || row.status === filter) &&
        (!term || normalizeSearch(row.name).includes(term) || !!row.member?.data.scoutRegistration?.includes(term))
    );
  }, [participantRows, filter, search]);

  if (!summary) return null;

  const closure = event?.data.closure;

  const counts: Record<ParticipantFilter, number> = {
    all: summary.participantsCount,
    paid: summary.paidCount,
    pending: summary.pendingCount,
    exempt: summary.exemptCount
  };

  const handleOpenExport = (event: MouseEvent<HTMLElement>) => setExportAnchor(event.currentTarget);

  const handleExportClick = (mode: ExportMode) => {
    handleExport(mode);
    setExportAnchor(null);
  };

  const handleStatusToggle = (memberId: string, current: ParticipantStatus) => (_: unknown, value: ParticipantStatus | null) => {
    if (value && value !== current) handleChangeStatus(memberId, value);
  };

  const handleConfirmRemove = () => {
    if (removeTarget) handleRemoveParticipant(removeTarget.memberId);
  };

  const isEmptyEvent = summary.participantsCount === 0;

  return (
    <section aria-label="Participantes do evento">
      {isEmptyEvent ? (
        <EmptyState
          icon={GroupsOutlined}
          title="Ninguém no evento ainda"
          description="Adicione pessoas da lista geral ou externos. Todos entram como pendentes."
          action={
            canEdit && (
              <Button variant="contained" startIcon={<GroupAdd />} onClick={() => setIsAddOpen(true)}>
                Adicionar participantes
              </Button>
            )
          }
        />
      ) : (
        <>
          <Toolbar rowFrom="lg">
            <FilterGroup<ParticipantFilter>
              value={filter}
              options={[
                { value: "all", label: "Todos", count: counts.all },
                ...participantStatusOptions.map((option) => ({ value: option.value, label: option.pluralLabel, count: counts[option.value] }))
              ]}
              onChange={setFilter}
              ariaLabel="Filtrar por situação"
            />
            <ToolbarActions>
              <TextField
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar"
                size="small"
                sx={{ flex: 1 }}
                slotProps={{
                  input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> },
                  htmlInput: { "aria-label": "Buscar participantes do evento" }
                }}
              />
              <Tooltip title="Exportar lista">
                <IconButton onClick={handleOpenExport} aria-label="Exportar lista" aria-haspopup="menu">
                  <FileDownloadOutlined />
                </IconButton>
              </Tooltip>
              {canEdit && (
                <Button variant="contained" startIcon={<GroupAdd />} onClick={() => setIsAddOpen(true)}>
                  Adicionar
                </Button>
              )}
            </ToolbarActions>
          </Toolbar>

          {visibleRows.length === 0 ? (
            <EmptyState icon={Search} title="Ninguém encontrado" description="Ajuste o filtro ou a busca." />
          ) : (
            <ListCard>
              {visibleRows.map((row) => {
                const statusOption = participantStatusOptions.find((option) => option.value === row.status);
                const registration = row.member?.data.scoutRegistration;
                const refund = closure?.mode === "distribute" && row.status === "paid" ? `Recebe ${formatCurrency(closure.amountPerRecipient ?? 0)}` : "";
                const details = [row.isExternal ? "Externo" : registration && `Registro ${registration}`, refund].filter(Boolean).join(" · ");
                return (
                  <ListRow key={row.memberId} sx={{ flexWrap: { xs: "wrap", sm: "nowrap" } }}>
                    <Avatar sx={{ width: 36, height: 36, fontSize: "0.8125rem", fontWeight: 600 }}>{getInitials(row.name)}</Avatar>
                    <RowText>
                      <Typography fontWeight={500} noWrap color={row.member || row.isExternal ? "text.primary" : "text.disabled"}>
                        {row.name}
                      </Typography>
                      {details && (
                        <Typography variant="body2" color="text.secondary">
                          {details}
                        </Typography>
                      )}
                    </RowText>
                    <RowActions>
                      {canEdit ? (
                        <StatusGroup
                          value={row.status}
                          exclusive
                          size="small"
                          onChange={handleStatusToggle(row.memberId, row.status)}
                          aria-label={`Situação de ${row.name}`}
                        >
                          {participantStatusOptions.map((option) => (
                            <ToggleButton key={option.value} value={option.value} color={option.color}>
                              {option.label}
                            </ToggleButton>
                          ))}
                        </StatusGroup>
                      ) : (
                        statusOption && <Chip size="small" variant="outlined" label={statusOption.label} color={statusOption.color} />
                      )}
                      {canEdit && (
                        <Tooltip title="Remover do evento">
                          <IconButton size="small" aria-label={`Remover ${row.name} do evento`} onClick={() => setRemoveTarget(row)}>
                            <Close fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      )}
                    </RowActions>
                  </ListRow>
                );
              })}
            </ListCard>
          )}
        </>
      )}

      <Menu anchorEl={exportAnchor} open={!!exportAnchor} onClose={() => setExportAnchor(null)}>
        <MenuItem onClick={() => handleExportClick("complete")}>
          <ListItemText primary="Lista completa" secondary="Todos em ordem alfabética" />
        </MenuItem>
        <MenuItem onClick={() => handleExportClick("byStatus")}>
          <ListItemText primary="Separada por situação" secondary="Pagos, pendentes e isentos" />
        </MenuItem>
      </Menu>

      {canEdit && <AddParticipantsDialog open={isAddOpen} onClose={() => setIsAddOpen(false)} />}

      <ConfirmDialog
        open={!!removeTarget}
        title="Remover do evento"
        message={
          removeTarget?.isExternal
            ? `Remover ${removeTarget.name} deste evento?`
            : `Remover ${removeTarget?.name ?? ""} deste evento? O cadastro geral não é alterado.`
        }
        confirmText="Remover"
        onConfirm={handleConfirmRemove}
        onClose={() => setRemoveTarget(undefined)}
      />
    </section>
  );
};

export default ParticipantsSection;
