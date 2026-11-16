import { useEffect, useState } from "react";
import { Autocomplete, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { normalizeSearch } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";

import type { AddParticipantsDialogProps } from "./types";
import type { MemberRecord } from "@utils/types/models/member";

const filterMembers = (options: MemberRecord[], { inputValue }: { inputValue: string }) => {
  const term = normalizeSearch(inputValue);
  if (!term) return options;
  return options.filter(
    ({ data }) => normalizeSearch(data.name).includes(term) || !!data.scoutRegistration?.includes(term)
  );
};

const AddParticipantsDialog = ({ open, onClose }: AddParticipantsDialogProps) => {
  const navigate = useNavigate();
  const { members, availableMembers, handleAddParticipants } = useEventDetailsPage();

  const [selected, setSelected] = useState<MemberRecord[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) setSelected([]);
  }, [open]);

  const handleSelectAll = () => setSelected(availableMembers);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await handleAddParticipants(selected.map((member) => member._id));
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Adicionar participantes</DialogTitle>
      <DialogContent>
        {members.length === 0 ? (
          <DialogContentText>Nenhum participante cadastrado ainda. Cadastre na lista geral primeiro.</DialogContentText>
        ) : availableMembers.length === 0 ? (
          <DialogContentText>Todos os participantes cadastrados já estão neste evento.</DialogContentText>
        ) : (
          <>
            <DialogContentText sx={{ mb: 2 }}>
              Selecione da lista geral. Todos entram como pendentes.
            </DialogContentText>
            <Autocomplete
              multiple
              disableCloseOnSelect
              options={availableMembers}
              value={selected}
              onChange={(_, value) => setSelected(value)}
              getOptionLabel={(member) => member.data.name}
              filterOptions={filterMembers}
              isOptionEqualToValue={(option, value) => option._id === value._id}
              renderOption={({ key, ...props }, member) => (
                <li key={key} {...props}>
                  {member.data.name}
                  {member.data.scoutRegistration && ` · ${member.data.scoutRegistration}`}
                </li>
              )}
              renderInput={(params) => <TextField {...params} label="Buscar por nome ou registro" autoFocus />}
              noOptionsText="Nenhum participante encontrado"
            />
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ flexWrap: "wrap", gap: 1 }}>
        <Button onClick={() => navigate("/members")} sx={{ mr: "auto" }}>
          Ir para o cadastro
        </Button>
        {availableMembers.length > 0 && (
          <Button onClick={handleSelectAll} disabled={isSubmitting}>
            Selecionar todos ({availableMembers.length})
          </Button>
        )}
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={isSubmitting || selected.length === 0}>
          Adicionar{selected.length > 0 ? ` (${selected.length})` : ""}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddParticipantsDialog;
