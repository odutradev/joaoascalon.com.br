import { useMemo, useState } from "react";
import { Button, IconButton, Tooltip, Typography } from "@mui/material";
import { Add, ArrowDownwardRounded, ArrowUpwardRounded, DeleteOutline, GroupsOutlined, Remove } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import { Amount, TypeIcon } from "@components/transactionRow/styles";
import SectionHeader from "@components/sectionHeader";
import ConfirmDialog from "@components/confirmDialog";
import ListCard from "@components/listCard";
import { formatCurrency, formatDate } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import useCategories from "@hooks/useCategories";
import TransactionDialog from "@pages/eventDetails/subcomponents/transactionDialog";
import { Actions } from "./styles";

import type { EventTransaction, EventTransactionType } from "@utils/types/models/event";

const CashboxSection = () => {
  const { event, summary, canEdit, handleRemoveTransaction } = useEventDetailsPage();
  const { getCategoryLabel } = useCategories();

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
    <section aria-labelledby="cashbox-title">
      <SectionHeader
        id="cashbox-title"
        title={`Saldo ${formatCurrency(summary.balance)}`}
        action={
          canEdit && (
            <Actions>
              <Button variant="outlined" color="success" startIcon={<Add />} onClick={() => setDialogType("entry")}>
                Entrada
              </Button>
              <Button variant="outlined" color="error" startIcon={<Remove />} onClick={() => setDialogType("exit")}>
                Saída
              </Button>
            </Actions>
          )
        }
      />

      <ListCard>
        <ListRow>
          <TypeIcon $tone="success" aria-hidden>
            <GroupsOutlined fontSize="small" />
          </TypeIcon>
          <RowText>
            <Typography fontWeight={500}>Pagamentos dos participantes</Typography>
            <Typography variant="body2" color="text.secondary">
              {summary.paidCount} × {formatCurrency(event.data.pricePerPerson)} · automático
            </Typography>
          </RowText>
          <Amount $tone="success" $isPending={false}>
            + {formatCurrency(summary.paymentsTotal)}
          </Amount>
        </ListRow>

        {transactions.map((transaction) => {
          const isEntry = transaction.type === "entry";
          return (
            <ListRow key={transaction.id}>
              <TypeIcon $tone={isEntry ? "success" : "error"} aria-hidden>
                {isEntry ? <ArrowDownwardRounded fontSize="small" /> : <ArrowUpwardRounded fontSize="small" />}
              </TypeIcon>
              <RowText>
                <Typography fontWeight={500} noWrap>
                  {transaction.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {getCategoryLabel("event", transaction.type, transaction.category) || (isEntry ? "Entrada" : "Saída")} ·{" "}
                  {formatDate(transaction.date)}
                </Typography>
              </RowText>
              <Amount $tone={isEntry ? "success" : "default"} $isPending={false}>
                {isEntry ? "+" : "−"} {formatCurrency(transaction.amount)}
              </Amount>
              {canEdit && (
                <Tooltip title="Excluir lançamento">
                  <IconButton size="small" aria-label={`Excluir lançamento ${transaction.title}`} onClick={() => setRemoveTarget(transaction)}>
                    <DeleteOutline fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            </ListRow>
          );
        })}
      </ListCard>

      {transactions.length === 0 && (
        <Typography variant="body2" color="text.secondary" mt={1.5}>
          Lance aqui o que entrou ou saiu além das inscrições: doações, rifas, transporte, alimentação.
        </Typography>
      )}

      {canEdit && <TransactionDialog type={dialogType} onClose={() => setDialogType(null)} />}

      <ConfirmDialog
        open={!!removeTarget}
        title="Excluir lançamento"
        message={`Excluir "${removeTarget?.title ?? ""}" do caixa do evento?`}
        onConfirm={handleConfirmRemove}
        onClose={() => setRemoveTarget(undefined)}
      />
    </section>
  );
};

export default CashboxSection;
