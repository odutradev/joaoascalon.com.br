import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";

import { eventTransactionSchema } from "@utils/validations/event";
import { getFieldErrors } from "@utils/functions/validation";
import { todayInputValue } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import FieldsGrid from "@components/fieldsGrid";
import MoneyField from "@components/moneyField";
import { parseMoneyInput } from "@utils/functions/money";
import CategorySelect from "@components/categorySelect";
import useCategories from "@hooks/useCategories";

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

  const handleAmountChange = (amount: string) => {
    setForm((previous) => ({ ...previous, amount }));
    setErrors((previous) => ({ ...previous, amount: undefined }));
  };

  const handleCategoryChange = (category: string) => {
    setForm((previous) => ({ ...previous, category }));
    setErrors((previous) => ({ ...previous, category: undefined }));
  };

  const handleChange = (field: keyof TransactionFormState) => (event: ChangeEvent<HTMLInputElement>) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleSubmit = async () => {
    const result = eventTransactionSchema.safeParse({ ...form, amount: parseMoneyInput(form.amount), type });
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
          <MoneyField
            label="Valor"
            value={form.amount}
            onChange={handleAmountChange}
            error={!!errors.amount}
            helperText={errors.amount}
            sx={{ gridColumn: "1 / -1" }}
            fullWidth
          />
          {type && (
            <CategorySelect options={getCategoryOptions("event", type)} value={form.category} onChange={handleCategoryChange} error={errors.category} />
          )}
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
