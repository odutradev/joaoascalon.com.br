import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

import { eventSchema } from "@utils/validations/event";
import { getFieldErrors } from "@utils/functions/validation";
import { todayInputValue } from "@utils/functions/format";
import FieldsGrid from "@components/fieldsGrid";
import MoneyField from "@components/moneyField";
import { formatMoneyInput, parseMoneyInput } from "@utils/functions/money";

import type { EventFormDialogProps, EventFormState } from "./types";
import type { FieldErrors } from "@utils/functions/validation";
import type { ChangeEvent } from "react";

const emptyForm = (): EventFormState => ({
  title: "",
  description: "",
  date: todayInputValue(),
  pricePerPerson: "",
  goal: ""
});

const EventFormDialog = ({ open, initialValues, onClose, onSubmit, onDelete }: EventFormDialogProps) => {
  const [form, setForm] = useState<EventFormState>(emptyForm);
  const [errors, setErrors] = useState<FieldErrors<EventFormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!initialValues;

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(
      initialValues
        ? {
            title: initialValues.title,
            description: initialValues.description ?? "",
            date: initialValues.date,
            pricePerPerson: formatMoneyInput(initialValues.pricePerPerson),
            goal: formatMoneyInput(initialValues.goal)
          }
        : emptyForm()
    );
  }, [open, initialValues]);

  const handleChange = (field: keyof EventFormState) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleMoneyChange = (field: "pricePerPerson" | "goal") => (value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const result = eventSchema.safeParse({
      ...form,
      pricePerPerson: parseMoneyInput(form.pricePerPerson),
      goal: parseMoneyInput(form.goal)
    });
    if (!result.success) {
      setErrors(getFieldErrors<EventFormState>(result.error));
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
      <DialogTitle>{isEditMode ? "Editar evento" : "Novo evento"}</DialogTitle>
      <DialogContent>
        <FieldsGrid>
          <TextField
            label="Nome do evento"
            value={form.title}
            onChange={handleChange("title")}
            error={!!errors.title}
            helperText={errors.title}
            fullWidth
            autoFocus
          />
          <TextField
            label="Data"
            type="date"
            value={form.date}
            onChange={handleChange("date")}
            error={!!errors.date}
            helperText={errors.date}
            slotProps={{ inputLabel: { shrink: true } }}
            fullWidth
          />
          <MoneyField
            label="Valor por pessoa"
            value={form.pricePerPerson}
            onChange={handleMoneyChange("pricePerPerson")}
            error={!!errors.pricePerPerson}
            helperText={errors.pricePerPerson}
            fullWidth
          />
          <MoneyField
            label="Meta de arrecadação"
            value={form.goal}
            onChange={handleMoneyChange("goal")}
            error={!!errors.goal}
            helperText={errors.goal}
            fullWidth
          />
          <TextField
            label="Descrição (opcional)"
            value={form.description}
            onChange={handleChange("description")}
            error={!!errors.description}
            helperText={errors.description}
            multiline
            minRows={2}
            fullWidth
            sx={{ gridColumn: "1 / -1" }}
          />
        </FieldsGrid>
      </DialogContent>
      <DialogActions>
        {onDelete && (
          <Button color="error" onClick={onDelete} disabled={isSubmitting} sx={{ mr: "auto" }}>
            Excluir evento
          </Button>
        )}
        <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" disabled={isSubmitting}>
          {isEditMode ? "Salvar" : "Criar evento"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EventFormDialog;
