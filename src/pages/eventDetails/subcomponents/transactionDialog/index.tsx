import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField, ToggleButton, ToggleButtonGroup } from "@mui/material";

import { eventTransactionSchema } from "@utils/validations/event";
import { getFieldErrors } from "@utils/functions/validation";
import { todayInputValue } from "@utils/functions/format";
import { formatMoneyInput, parseMoneyInput } from "@utils/functions/money";
import useEventDetailsPage from "@pages/eventDetails/hook";
import CategorySelect from "@components/categorySelect";
import ConfirmDialog from "@components/confirmDialog";
import MoneyField from "@components/moneyField";
import useCategories from "@hooks/useCategories";
import { Fields, Row } from "./styles";

import type { TransactionDialogProps, TransactionFormState } from "./types";
import type { EventTransactionType } from "@utils/types/models/event";
import type { FieldErrors } from "@utils/functions/validation";

const TransactionDialog = ({ open, transaction, onClose }: TransactionDialogProps) => {
  const { handleSaveTransaction, handleRemoveTransaction } = useEventDetailsPage();
  const { getCategoryOptions } = useCategories();
  const firstCategory = (type: EventTransactionType) => getCategoryOptions("event", type)[0]?.key ?? "";

  const [form, setForm] = useState<TransactionFormState>({ type: "entry", title: "", amount: "", category: "", date: todayInputValue() });
  const [errors, setErrors] = useState<FieldErrors<TransactionFormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const isEditMode = !!transaction;
  const isEntry = form.type === "entry";

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setForm(
      transaction
        ? {
            type: transaction.type,
            title: transaction.title,
            amount: formatMoneyInput(transaction.amount),
            category: transaction.category ?? "",
            date: transaction.date
          }
        : { type: "entry", title: "", amount: "", category: getCategoryOptions("event", "entry")[0]?.key ?? "", date: todayInputValue() }
    );
  }, [open, transaction, getCategoryOptions]);

  const updateField = <K extends keyof TransactionFormState>(field: K, value: TransactionFormState[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleTypeChange = (_: unknown, type: EventTransactionType | null) => {
    if (!type) return;
    setForm((previous) => ({ ...previous, type, category: firstCategory(type) }));
  };

  const handleSubmit = async () => {
    const result = eventTransactionSchema.safeParse({ ...form, amount: parseMoneyInput(form.amount) });
    if (!result.success) {
      setErrors(getFieldErrors<TransactionFormState>(result.error));
      return;
    }
    setIsSubmitting(true);
    await handleSaveTransaction(result.data, transaction?.id);
    setIsSubmitting(false);
    onClose();
  };

  const handleDelete = async () => {
    if (!transaction) return;
    await handleRemoveTransaction(transaction.id);
    onClose();
  };

  const title = isEditMode ? "Editar movimentação" : isEntry ? "Nova entrada" : "Nova saída";

  return (
    <>
      <Dialog open={open} onClose={onClose}>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent>
          <Fields>
            {!isEditMode && (
              <ToggleButtonGroup value={form.type} exclusive onChange={handleTypeChange} fullWidth aria-label="Tipo">
                <ToggleButton value="entry" color="success">
                  Entrada
                </ToggleButton>
                <ToggleButton value="exit" color="error">
                  Saída
                </ToggleButton>
              </ToggleButtonGroup>
            )}

            <MoneyField
              label="Valor"
              isLarge
              value={form.amount}
              onChange={(amount) => updateField("amount", amount)}
              error={!!errors.amount}
              helperText={errors.amount}
              autoFocus={!isEditMode}
              fullWidth
            />

            <TextField
              label="Descrição"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              error={!!errors.title}
              helperText={errors.title}
              placeholder={isEntry ? "Ex: venda de rifa" : "Ex: transporte"}
              fullWidth
            />

            <Row>
              <CategorySelect
                options={getCategoryOptions("event", form.type)}
                value={form.category}
                onChange={(key) => updateField("category", key)}
                error={errors.category}
              />
              <TextField
                label="Data"
                type="date"
                value={form.date}
                onChange={(event) => updateField("date", event.target.value)}
                error={!!errors.date}
                helperText={errors.date}
                slotProps={{ inputLabel: { shrink: true } }}
                fullWidth
              />
            </Row>
          </Fields>
        </DialogContent>
        <DialogActions>
          {isEditMode && (
            <Button color="error" onClick={() => setIsDeleteOpen(true)} disabled={isSubmitting} sx={{ mr: "auto" }}>
              Excluir
            </Button>
          )}
          <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </Button>
          <Button variant="contained" onClick={handleSubmit} disabled={isSubmitting}>
            {isEditMode ? "Salvar" : "Lançar"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={isDeleteOpen}
        title="Excluir movimentação"
        message={`Excluir "${transaction?.title ?? ""}" do caixa do evento?`}
        onConfirm={handleDelete}
        onClose={() => setIsDeleteOpen(false)}
      />
    </>
  );
};

export default TransactionDialog;
