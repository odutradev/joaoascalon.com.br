import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, InputAdornment, TextField } from "@mui/material";

import { eventTransactionSchema } from "@utils/validations/event";
import { getFieldErrors } from "@utils/functions/validation";
import { todayInputValue } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import FieldsGrid from "@components/fieldsGrid";
import CategoryPicker from "@components/categoryPicker";
import useCategories from "@hooks/useCategories";
import { FullRow } from "./styles";

import type { ChangeEvent } from "react";
import type { TransactionDialogProps, TransactionFormState } from "./types";
import type { FieldErrors } from "@utils/functions/validation";

const TransactionDialog = ({ type, onClose }: TransactionDialogProps) => {
  const { handleAddTransaction } = useEventDetailsPage();
  const { getCategoryOptions } = useCategories();

  const [form, setForm] = useState<TransactionFormState>({ title: "", amount: "", category: "", date: todayInputValue() });
  const [errors, setErrors] = useState<FieldErrors<TransactionFormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEntry = type === "entry";

  useEffect(() => {
    if (!type) return;
    setErrors({});
    setForm({ title: "", amount: "", category: getCategoryOptions("event", type)[0]?.key ?? "", date: todayInputValue() });
  }, [type, getCategoryOptions]);

  const handleCategoryChange = (category: string) => {
    setForm((previous) => ({ ...previous, category }));
    setErrors((previous) => ({ ...previous, category: undefined }));
  };

  const handleChange = (field: keyof TransactionFormState) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const result = eventTransactionSchema.safeParse({ ...form, type });
    if (!result.success) {
      setErrors(getFieldErrors<TransactionFormState>(result.error));
      return;
    }
    setIsSubmitting(true);
    try {
      await handleAddTransaction(result.data);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={!!type} onClose={onClose}>
      <DialogTitle>{isEntry ? "Nova entrada no caixa" : "Nova saída do caixa"}</DialogTitle>
      <DialogContent>
        <FieldsGrid>
          <TextField
            label="Descrição"
            value={form.title}
            onChange={handleChange("title")}
            error={!!errors.title}
            helperText={errors.title ?? (isEntry ? "Ex: doação, venda de rifa" : "Ex: transporte, alimentação")}
            sx={{ gridColumn: "1 / -1" }}
            fullWidth
            autoFocus
          />
          {type && (
            <FullRow>
              <CategoryPicker options={getCategoryOptions("event", type)} value={form.category} onChange={handleCategoryChange} error={errors.category} />
            </FullRow>
          )}
          <TextField
            label="Valor"
            type="number"
            value={form.amount}
            onChange={handleChange("amount")}
            error={!!errors.amount}
            helperText={errors.amount}
            slotProps={{
              input: { startAdornment: <InputAdornment position="start">R$</InputAdornment> },
              htmlInput: { min: 0, step: "0.01" }
            }}
            fullWidth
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
        </FieldsGrid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" color={isEntry ? "success" : "error"} disabled={isSubmitting}>
          Lançar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionDialog;
