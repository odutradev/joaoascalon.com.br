import { useMemo, useState } from "react";
import {
  Button,
  Chip,
  IconButton,
  InputAdornment,
  ListItemText,
  Menu,
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Tooltip,
  Typography,
  Box
} from "@mui/material";
import { Download, GroupAdd, PersonRemove, Search, Groups } from "@mui/icons-material";

import { participantStatusOptions } from "@assets/data/participantStatus";
import ConfirmDialog from "@components/confirmDialog";
import EmptyState from "@components/emptyState";
import { normalizeSearch } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import AddParticipantsDialog from "@pages/eventDetails/subcomponents/addParticipantsDialog";
import {
  FilterChips,
  ParticipantActions,
  ParticipantInfo,
  ParticipantItem,
  ParticipantList,
  SectionHeader,
  Toolbar
} from "./styles";

import type { MouseEvent } from "react";
import type { ParticipantFilter } from "./types";
import type { ParticipantRow, ExportMode } from "@pages/eventDetails/hook/types";
import type { ParticipantStatus } from "@utils/types/models/event";

const ParticipantsSection = () => {
  const { summary, participantRows, canEdit, handleChangeStatus, handleRemoveParticipant, handleExport } = useEventDetailsPage();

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

  return (
    <Box component="section" aria-labelledby="participants-title" mb={4}>
      <SectionHeader>
        <Typography id="participants-title" variant="h6" component="h2" fontWeight={600}>
          Participantes ({summary.participantsCount})
        </Typography>
        <Box display="flex" gap={1}>
          <Button
            variant="outlined"
            startIcon={<Download />}
            onClick={handleOpenExport}
            disabled={summary.participantsCount === 0}
            aria-haspopup="menu"
          >
            Exportar
          </Button>
          {canEdit && (
            <Button variant="contained" startIcon={<GroupAdd />} onClick={() => setIsAddOpen(true)}>
              Adicionar
            </Button>
          )}
        </Box>
      </SectionHeader>

      <Toolbar>
        <FilterChips role="group" aria-label="Filtrar por situação">
          <Chip
            label={`Todos (${counts.all})`}
            color={filter === "all" ? "primary" : "default"}
            variant={filter === "all" ? "filled" : "outlined"}
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
          />
          {participantStatusOptions.map((option) => (
            <Chip
              key={option.value}
              label={`${option.pluralLabel} (${counts[option.value]})`}
              color={filter === option.value ? option.color : "default"}
              variant={filter === option.value ? "filled" : "outlined"}
              onClick={() => setFilter(option.value)}
              aria-pressed={filter === option.value}
            />
          ))}
        </FilterChips>
        <TextField
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por nome ou registro"
          size="small"
          sx={{ flex: 1 }}
          slotProps={{
            input: { startAdornment: <InputAdornment position="start"><Search /></InputAdornment> },
            htmlInput: { "aria-label": "Buscar participantes do evento" }
          }}
        />
      </Toolbar>

      {visibleRows.length === 0 ? (
        <EmptyState
          icon={Groups}
          title={summary.participantsCount === 0 ? "Nenhum participante no evento" : "Nenhum participante encontrado"}
          description={summary.participantsCount === 0 ? "Adicione participantes a partir do cadastro geral" : "Ajuste o filtro ou a busca"}
        />
      ) : (
        <ParticipantList>
          {visibleRows.map((row) => {
            const statusOption = participantStatusOptions.find((option) => option.value === row.status);
            return (
              <ParticipantItem key={row.memberId}>
                <ParticipantInfo>
                  <Typography fontWeight={600} noWrap color={row.member ? "text.primary" : "text.disabled"}>
                    {row.name}
                  </Typography>
                  {row.member?.data.scoutRegistration && (
                    <Typography variant="body2" color="text.secondary">
                      Registro {row.member.data.scoutRegistration}
                    </Typography>
                  )}
                </ParticipantInfo>
                <ParticipantActions>
                  {canEdit ? (
                    <ToggleButtonGroup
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
                    </ToggleButtonGroup>
                  ) : (
                    statusOption && <Chip size="small" label={statusOption.label} color={statusOption.color} />
                  )}
                  {canEdit && (
                    <Tooltip title="Remover do evento">
                      <IconButton aria-label={`Remover ${row.name} do evento`} color="error" onClick={() => setRemoveTarget(row)}>
                        <PersonRemove />
                      </IconButton>
                    </Tooltip>
                  )}
                </ParticipantActions>
              </ParticipantItem>
            );
          })}
        </ParticipantList>
      )}

      <Menu anchorEl={exportAnchor} open={!!exportAnchor} onClose={() => setExportAnchor(null)}>
        <MenuItem onClick={() => handleExportClick("complete")}>
          <ListItemText primary="Lista completa" secondary="Todos em ordem alfabética, com a situação" />
        </MenuItem>
        <MenuItem onClick={() => handleExportClick("byStatus")}>
          <ListItemText primary="Separada por situação" secondary="Pagos, pendentes e isentos em blocos" />
        </MenuItem>
      </Menu>

      {canEdit && <AddParticipantsDialog open={isAddOpen} onClose={() => setIsAddOpen(false)} />}

      <ConfirmDialog
        open={!!removeTarget}
        title="Remover participante"
        message={`Remover ${removeTarget?.name ?? ""} deste evento? O cadastro geral não é alterado.`}
        confirmText="Remover"
        onConfirm={handleConfirmRemove}
        onClose={() => setRemoveTarget(undefined)}
      />
    </Box>
  );
};

export default ParticipantsSection;
