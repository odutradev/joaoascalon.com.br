import { useMemo, useState } from "react";
import { Button, IconButton, Tooltip, Typography, Box } from "@mui/material";
import { Delete, Groups, RemoveCircleOutline, AddCircleOutline } from "@mui/icons-material";

import ConfirmDialog from "@components/confirmDialog";
import { formatCurrency, formatDate } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import TransactionDialog from "@pages/eventDetails/subcomponents/transactionDialog";
import { Amount, CashList, CashRow, CashRowInfo, SectionHeader } from "./styles";

import type { EventTransaction, EventTransactionType } from "@utils/types/models/event";

const CashboxSection = () => {
  const { event, summary, canEdit, handleRemoveTransaction } = useEventDetailsPage();

  const [dialogType, setDialogType] = useState<EventTransactionType | null>(null);
  const [removeTarget, setRemoveTarget] = useState<EventTransaction>();

  const transactions = useMemo(
    () => [...(event?.data.transactions ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    [event]
  );

  if (!event || !summary) return null;

  const handleConfirmRemove = () => {
    if (removeTarget) handleRemoveTransaction(removeTarget.id);
  };

  return (
    <Box component="section" aria-labelledby="cashbox-title" mb={4}>
      <SectionHeader>
        <Typography id="cashbox-title" variant="h6" component="h2" fontWeight={600}>
          Caixa do evento
        </Typography>
        {canEdit && (
          <Box display="flex" gap={1}>
            <Button variant="outlined" color="success" startIcon={<AddCircleOutline />} onClick={() => setDialogType("entry")}>
              Entrada
            </Button>
            <Button variant="outlined" color="error" startIcon={<RemoveCircleOutline />} onClick={() => setDialogType("exit")}>
              Saída
            </Button>
          </Box>
        )}
      </SectionHeader>

      <CashList>
        <CashRow>
          <Groups color="success" aria-hidden />
          <CashRowInfo>
            <Typography fontWeight={600}>Pagamentos dos participantes</Typography>
            <Typography variant="body2" color="text.secondary">
              {summary.paidCount} × {formatCurrency(event.data.pricePerPerson)} · calculado automaticamente
            </Typography>
          </CashRowInfo>
          <Amount color="success.main">+ {formatCurrency(summary.paymentsTotal)}</Amount>
        </CashRow>

        {transactions.map((transaction) => {
          const isEntry = transaction.type === "entry";
          return (
            <CashRow key={transaction.id}>
              {isEntry ? <AddCircleOutline color="success" aria-hidden /> : <RemoveCircleOutline color="error" aria-hidden />}
              <CashRowInfo>
                <Typography fontWeight={600} noWrap>
                  {transaction.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {isEntry ? "Entrada" : "Saída"} · {formatDate(transaction.date)}
                </Typography>
              </CashRowInfo>
              <Amount color={isEntry ? "success.main" : "error.main"}>
                {isEntry ? "+" : "−"} {formatCurrency(transaction.amount)}
              </Amount>
              {canEdit && (
                <Tooltip title="Excluir lançamento">
                  <IconButton aria-label={`Excluir lançamento ${transaction.title}`} color="error" onClick={() => setRemoveTarget(transaction)}>
                    <Delete />
                  </IconButton>
                </Tooltip>
              )}
            </CashRow>
          );
        })}
      </CashList>

      {canEdit && <TransactionDialog type={dialogType} onClose={() => setDialogType(null)} />}

      <ConfirmDialog
        open={!!removeTarget}
        title="Excluir lançamento"
        message={`Excluir "${removeTarget?.title ?? ""}" do caixa do evento?`}
        onConfirm={handleConfirmRemove}
        onClose={() => setRemoveTarget(undefined)}
      />
    </Box>
  );
};

export default CashboxSection;
