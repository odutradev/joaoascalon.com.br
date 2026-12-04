import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

import { formatCpf, onlyDigits } from "@utils/functions/cpf";
import { getFieldErrors } from "@utils/functions/validation";
import { memberSchema } from "@utils/validations/member";
import FieldsGrid from "@components/fieldsGrid";

import type { ChangeEvent } from "react";
import type { MemberFormDialogProps, MemberFormState } from "./types";
import type { FieldErrors } from "@utils/functions/validation";

const emptyForm: MemberFormState = { name: "", cpf: "", birthDate: "", scoutRegistration: "" };

const MemberFormDialog = ({ open, initialValues, onClose, onSubmit, onDelete }: MemberFormDialogProps) => {
  const [form, setForm] = useState<MemberFormState>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors<MemberFormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!initialValues;

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(
      initialValues
        ? {
            name: initialValues.name,
            cpf: formatCpf(initialValues.cpf ?? ""),
            birthDate: initialValues.birthDate ?? "",
            scoutRegistration: initialValues.scoutRegistration ?? ""
          }
        : emptyForm
    );
  }, [open, initialValues]);

  const updateField = (field: keyof MemberFormState, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleChange = (field: keyof MemberFormState) => (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (field === "cpf") return updateField(field, formatCpf(value));
    if (field === "scoutRegistration") return updateField(field, onlyDigits(value).slice(0, 6));
    updateField(field, value);
  };

  const handleSubmit = async () => {
    const result = memberSchema.safeParse(form);
    if (!result.success) {
      setErrors(getFieldErrors<MemberFormState>(result.error));
      return;
    }
    setIsSubmitting(true);
    try {
      await onSubmit(result.data);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{isEditMode ? "Editar pessoa" : "Nova pessoa"}</DialogTitle>
      <DialogContent>
        <FieldsGrid columns={1}>
          <TextField
            label="Nome completo"
            value={form.name}
            onChange={handleChange("name")}
            error={!!errors.name}
            helperText={errors.name}
            sx={{ gridColumn: "1 / -1" }}
            fullWidth
            autoFocus
          />
          <TextField
            label="CPF (opcional)"
            value={form.cpf}
            onChange={handleChange("cpf")}
            error={!!errors.cpf}
            helperText={errors.cpf}
            placeholder="000.000.000-00"
            slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "off" } }}
            fullWidth
          />
          <TextField
            label="Data de nascimento (opcional)"
            type="date"
            value={form.birthDate}
            onChange={handleChange("birthDate")}
            error={!!errors.birthDate}
            helperText={errors.birthDate}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
          />
          <TextField
            label="Registro escoteiro (opcional)"
            value={form.scoutRegistration}
            onChange={handleChange("scoutRegistration")}
            error={!!errors.scoutRegistration}
            helperText={errors.scoutRegistration ?? "6 dígitos, ex: 869824"}
            placeholder="869824"
            slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "off" } }}
            fullWidth
          />
        </FieldsGrid>
      </DialogContent>
      <DialogActions>
        {onDelete && (
          <Button color="error" onClick={onDelete} disabled={isSubmitting} sx={{ mr: "auto" }}>
            Excluir
          </Button>
        )}
        <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={isSubmitting}>
          {isEditMode ? "Salvar" : "Cadastrar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MemberFormDialog;
