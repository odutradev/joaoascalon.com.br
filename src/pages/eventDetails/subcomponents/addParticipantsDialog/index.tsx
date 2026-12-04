import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  InputAdornment,
  Tab,
  Tabs,
  TextField,
  Typography
} from "@mui/material";
import { Search } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import { externalParticipantSchema } from "@utils/validations/event";
import { normalizeSearch } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import { Content, EmptyMessage, MemberList, MemberOption, OptionText, SelectAllRow, TabsBar } from "./styles";

import type { FormEvent } from "react";
import type { AddParticipantsDialogProps, AddParticipantsTab } from "./types";

const AddParticipantsDialog = ({ open, onClose }: AddParticipantsDialogProps) => {
  const navigate = useNavigate();
  const { members, availableMembers, handleAddParticipants, handleAddExternalParticipant } = useEventDetailsPage();

  const [tab, setTab] = useState<AddParticipantsTab>("members");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [externalName, setExternalName] = useState("");
  const [externalError, setExternalError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTab(availableMembers.length > 0 ? "members" : "external");
    setSearch("");
    setSelectedIds(new Set());
    setExternalName("");
    setExternalError(undefined);
  }, [open, availableMembers.length]);

  const visibleMembers = useMemo(() => {
    const term = normalizeSearch(search);
    if (!term) return availableMembers;
    return availableMembers.filter(
      ({ data }) => normalizeSearch(data.name).includes(term) || !!data.scoutRegistration?.includes(term)
    );
  }, [availableMembers, search]);

  const visibleSelectedCount = visibleMembers.filter((member) => selectedIds.has(member.id)).length;
  const isAllVisibleSelected = visibleMembers.length > 0 && visibleSelectedCount === visibleMembers.length;
  const isMembersTab = tab === "members";

  const handleToggleMember = (memberId: string) => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      if (next.has(memberId)) next.delete(memberId);
      else next.add(memberId);
      return next;
    });
  };

  const handleToggleAll = () => {
    setSelectedIds((previous) => {
      const next = new Set(previous);
      visibleMembers.forEach((member) => (isAllVisibleSelected ? next.delete(member.id) : next.add(member.id)));
      return next;
    });
  };

  const handleSubmit = async (event?: FormEvent) => {
    event?.preventDefault();
    if (isMembersTab) {
      if (selectedIds.size === 0) return;
      setIsSubmitting(true);
      await handleAddParticipants([...selectedIds]);
      setIsSubmitting(false);
      onClose();
      return;
    }
    const result = externalParticipantSchema.safeParse({ name: externalName });
    if (!result.success) {
      setExternalError(result.error.issues[0]?.message);
      return;
    }
    setIsSubmitting(true);
    await handleAddExternalParticipant(result.data.name);
    setIsSubmitting(false);
    onClose();
  };

  const renderMembersTab = () => {
    if (members.length === 0 || availableMembers.length === 0) {
      return (
        <EmptyMessage>
          <Typography variant="body2">
            {members.length === 0 ? "Ninguém cadastrado na lista geral ainda." : "Todos da lista geral já estão neste evento."}
          </Typography>
          {members.length === 0 && (
            <Button variant="outlined" onClick={() => navigate("/members")}>
              Ir para o cadastro
            </Button>
          )}
        </EmptyMessage>
      );
    }

    return (
      <>
        <TextField
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar por nome ou registro"
          size="small"
          fullWidth
          autoFocus
          slotProps={{
            input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> },
            htmlInput: { "aria-label": "Buscar na lista geral" }
          }}
        />
        <SelectAllRow>
          <FormControlLabel
            control={
              <Checkbox
                checked={isAllVisibleSelected}
                indeterminate={visibleSelectedCount > 0 && !isAllVisibleSelected}
                onChange={handleToggleAll}
                disabled={visibleMembers.length === 0}
              />
            }
            label={search ? "Selecionar resultados" : "Selecionar todos"}
          />
          <Typography variant="body2" color="text.secondary" aria-live="polite">
            {selectedIds.size} de {availableMembers.length}
          </Typography>
        </SelectAllRow>
        <MemberList aria-label="Lista geral">
          {visibleMembers.length === 0 ? (
            <EmptyMessage as="li">
              <Typography variant="body2">Ninguém encontrado</Typography>
            </EmptyMessage>
          ) : (
            visibleMembers.map((member) => (
              <li key={member.id}>
                <MemberOption>
                  <Checkbox checked={selectedIds.has(member.id)} onChange={() => handleToggleMember(member.id)} />
                  <OptionText>
                    <Typography fontWeight={500} noWrap>
                      {member.data.name}
                    </Typography>
                    {member.data.scoutRegistration && (
                      <Typography variant="body2" color="text.secondary" noWrap>
                        Registro {member.data.scoutRegistration}
                      </Typography>
                    )}
                  </OptionText>
                </MemberOption>
              </li>
            ))
          )}
        </MemberList>
      </>
    );
  };

  const submitLabel = isMembersTab && selectedIds.size > 0 ? `Adicionar (${selectedIds.size})` : "Adicionar";
  const isSubmitDisabled = isSubmitting || (isMembersTab ? selectedIds.size === 0 : !externalName.trim());

  return (
    <Dialog open={open} onClose={onClose} slotProps={{ paper: { component: "form", onSubmit: handleSubmit } }}>
      <DialogTitle>Adicionar participantes</DialogTitle>
      <TabsBar>
        <Tabs value={tab} onChange={(_, value: AddParticipantsTab) => setTab(value)} variant="fullWidth" aria-label="Origem do participante">
          <Tab value="members" label="Lista geral" />
          <Tab value="external" label="Externo" />
        </Tabs>
      </TabsBar>
      <DialogContent>
        <Content>
          {isMembersTab ? (
            renderMembersTab()
          ) : (
            <TextField
              label="Nome"
              value={externalName}
              onChange={(event) => {
                setExternalName(event.target.value);
                setExternalError(undefined);
              }}
              error={!!externalError}
              helperText={externalError ?? "Para quem não está na lista geral, como convidados e familiares."}
              autoFocus
              fullWidth
            />
          )}
        </Content>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" disabled={isSubmitDisabled}>
          {submitLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddParticipantsDialog;
