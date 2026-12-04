import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

import { categorySchema } from "@utils/validations/category";

import type { FormEvent } from "react";
import type { CategoryFormDialogProps } from "./types";

const CategoryFormDialog = ({ open, title, initialLabel = "", onClose, onSubmit }: CategoryFormDialogProps) => {
  const [label, setLabel] = useState(initialLabel);
  const [error, setError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!open) return;
    setLabel(initialLabel);
    setError(undefined);
  }, [open, initialLabel]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const result = categorySchema.safeParse({ label });
    if (!result.success) {
      setError(result.error.issues[0]?.message);
      return;
    }
    setIsSubmitting(true);
    const submitError = await onSubmit(result.data.label);
    setIsSubmitting(false);
    if (submitError) setError(submitError);
  };

  return (
    <Dialog open={open} onClose={onClose} slotProps={{ paper: { component: "form", onSubmit: handleSubmit } }}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <TextField
          label="Nome"
          value={label}
          onChange={(event) => {
            setLabel(event.target.value);
            setError(undefined);
          }}
          error={!!error}
          helperText={error}
          margin="dense"
          autoFocus
          fullWidth
        />
      </DialogContent>
      <DialogActions>
        <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button type="submit" variant="contained" disabled={isSubmitting}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryFormDialog;
