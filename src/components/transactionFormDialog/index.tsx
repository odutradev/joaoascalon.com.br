import { useEffect, useState } from "react";
import {
  Button,
  Chip,
  Collapse,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  InputAdornment,
  Switch,
  TextField,
  ToggleButton,
  ToggleButtonGroup
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";

import { createTransaction, deleteTransaction, updateTransaction } from "@actions/transactions";
import { transactionCategories } from "@assets/data/transactionCategories";
import { fromDateInputValue, isSameMonth, toDateInputValue, todayInputValue } from "@utils/functions/format";
import { getFieldErrors } from "@utils/functions/validation";
import { transactionSchema } from "@utils/validations/transaction";
import ConfirmDialog from "@components/confirmDialog";
import runAction from "@hooks/useAction";
import { AmountField, CategoryChips, Fields, Row } from "./styles";

import type { TransactionFormDialogProps, TransactionFormState } from "./types";
import type { Transaction, TransactionType } from "@utils/types/models/transaction";
import type { FieldErrors } from "@utils/functions/validation";

// Mês selecionado no caixa vira o dia 15 dele; no mês atual, hoje
const defaultDate = (month?: Date) => {
  if (!month || isSameMonth(new Date().toISOString(), month)) return todayInputValue();
  return toDateInputValue(new Date(month.getFullYear(), month.getMonth(), 15, 12).toISOString());
};

const emptyForm = (type: TransactionType, month?: Date): TransactionFormState => ({
  type,
  title: "",
  amount: "",
  category: transactionCategories[type][0].value,
  date: defaultDate(month),
  completed: true,
  dueDate: "",
  description: ""
});

const TransactionFormDialog = ({ open, transaction, defaultType = "entry", defaultMonth, onClose, onSaved }: TransactionFormDialogProps) => {
  const [form, setForm] = useState<TransactionFormState>(() => emptyForm(defaultType));
  const [errors, setErrors] = useState<FieldErrors<TransactionFormState>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const isEditMode = !!transaction;
  const isEntry = form.type === "entry";

  useEffect(() => {
    if (!open) return;
    setErrors({});
    if (transaction) {
      const { data } = transaction;
      setForm({
        type: data.type,
        title: data.title,
        amount: String(data.amount),
        category: data.category,
        date: toDateInputValue(data.createdAt),
        completed: data.completed,
        dueDate: toDateInputValue(data.dueDate),
        description: data.description ?? ""
      });
      setShowDetails(!!(data.dueDate || data.description));
    } else {
      setForm(emptyForm(defaultType, defaultMonth));
      setShowDetails(false);
    }
  }, [open, transaction, defaultType, defaultMonth]);

  const updateField = <K extends keyof TransactionFormState>(field: K, value: TransactionFormState[K]) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
  };

  const handleTypeChange = (_: unknown, type: TransactionType | null) => {
    if (!type) return;
    setForm((previous) => ({ ...previous, type, category: transactionCategories[type][0].value }));
  };

  const handleSubmit = async () => {
    const result = transactionSchema.safeParse({ ...form, amount: form.amount.replace(",", ".") });
    if (!result.success) {
      setErrors(getFieldErrors<TransactionFormState>(result.error));
      return;
    }
    const { date, dueDate, description, ...rest } = result.data;
    const keepsConfirmation = transaction?.data.completed && rest.completed;
    const data: Transaction = {
      ...rest,
      createdAt: fromDateInputValue(date),
      ...(dueDate && { dueDate: fromDateInputValue(dueDate) }),
      ...(description && { description }),
      ...(rest.completed && {
        confirmationDate: keepsConfirmation ? transaction?.data.confirmationDate : new Date().toISOString()
      })
    };

    setIsSubmitting(true);
    try {
      await runAction({
        action: async () => (transaction ? await updateTransaction(transaction, data) : await createTransaction(data)),
        toastMessages: {
          pending: "Salvando...",
          success: transaction ? "Movimentação atualizada" : isEntry ? "Entrada lançada" : "Saída lançada",
          error: "Erro ao salvar"
        },
        callback: onSaved
      });
      onClose();
    } catch {
      // o toast de erro já avisou; o formulário fica aberto para tentar de novo
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!transaction) return;
    await runAction({
      action: async () => await deleteTransaction(transaction),
      toastMessages: { pending: "Excluindo...", success: "Movimentação excluída", error: "Erro ao excluir" },
      callback: onSaved
    })
      .then(onClose)
      .catch(() => undefined);
  };

  const completedLabel = isEntry ? "Já recebido" : "Já pago";
  const title = isEditMode ? "Editar movimentação" : isEntry ? "Nova entrada" : "Nova saída";

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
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

            <AmountField
              label="Valor"
              value={form.amount}
              onChange={(event) => updateField("amount", event.target.value.replace(/[^\d.,]/g, ""))}
              error={!!errors.amount}
              helperText={errors.amount}
              placeholder="0,00"
              autoFocus={!isEditMode}
              fullWidth
              slotProps={{
                input: { startAdornment: <InputAdornment position="start">R$</InputAdornment> },
                htmlInput: { inputMode: "decimal" }
              }}
            />

            <TextField
              label="Descrição"
              value={form.title}
              onChange={(event) => updateField("title", event.target.value)}
              error={!!errors.title}
              helperText={errors.title}
              placeholder={isEntry ? "Ex: mensalidade de novembro" : "Ex: compra de cordas"}
              fullWidth
            />

            <CategoryChips role="radiogroup" aria-label="Categoria">
              {transactionCategories[form.type].map((option) => {
                const isSelected = form.category === option.value;
                return (
                  <Chip
                    key={option.value}
                    label={option.label}
                    role="radio"
                    aria-checked={isSelected}
                    color={isSelected ? "primary" : "default"}
                    variant={isSelected ? "filled" : "outlined"}
                    onClick={() => updateField("category", option.value)}
                  />
                );
              })}
            </CategoryChips>

            <Row>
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
              <FormControlLabel
                control={<Switch checked={form.completed} onChange={(event) => updateField("completed", event.target.checked)} />}
                label={completedLabel}
                sx={{ flexShrink: 0, mr: 0 }}
              />
            </Row>

            <Button
              size="small"
              color="inherit"
              onClick={() => setShowDetails((previous) => !previous)}
              endIcon={<ExpandMore sx={{ transform: showDetails ? "rotate(180deg)" : "none", transition: "transform .2s" }} />}
              sx={{ alignSelf: "flex-start", color: "text.secondary", ml: -1 }}
              aria-expanded={showDetails}
            >
              Mais detalhes
            </Button>
            <Collapse in={showDetails} unmountOnExit>
              <Fields>
                <TextField
                  label="Vencimento (opcional)"
                  type="date"
                  value={form.dueDate}
                  onChange={(event) => updateField("dueDate", event.target.value)}
                  slotProps={{ inputLabel: { shrink: true } }}
                  fullWidth
                />
                <TextField
                  label="Observações (opcional)"
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  error={!!errors.description}
                  helperText={errors.description}
                  multiline
                  minRows={2}
                  fullWidth
                />
              </Fields>
            </Collapse>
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
        message={`Excluir "${transaction?.data.title ?? ""}"? Isso não pode ser desfeito.`}
        onConfirm={handleDelete}
        onClose={() => setIsDeleteOpen(false)}
      />
    </>
  );
};

export default TransactionFormDialog;
