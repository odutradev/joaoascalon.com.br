import { useMemo, useState } from "react";
import { Button, Typography } from "@mui/material";
import { Add, ArrowDownwardRounded, ArrowUpwardRounded, GroupsOutlined } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import { Amount, TypeIcon } from "@components/transactionRow/styles";
import SectionHeader from "@components/sectionHeader";
import ListCard from "@components/listCard";
import { formatCurrency, formatDate } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import useCategories from "@hooks/useCategories";
import TransactionDialog from "@pages/eventDetails/subcomponents/transactionDialog";

import type { EventTransaction } from "@utils/types/models/event";

const CashboxSection = () => {
  const { event, summary, canEdit } = useEventDetailsPage();
  const { getCategoryLabel } = useCategories();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editing, setEditing] = useState<EventTransaction>();

  const transactions = useMemo(
    () => [...(event?.data.transactions ?? [])].sort((a, b) => b.date.localeCompare(a.date)),
    [event]
  );

  if (!event || !summary) return null;

  const handleOpenCreate = () => {
    setEditing(undefined);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (transaction: EventTransaction) => {
    setEditing(transaction);
    setIsFormOpen(true);
  };

  return (
    <section aria-labelledby="cashbox-title">
      <SectionHeader
        id="cashbox-title"
        title={`Saldo ${formatCurrency(summary.balance)}`}
        action={
          canEdit && (
            <Button variant="outlined" startIcon={<Add />} onClick={handleOpenCreate}>
              Nova movimentação
            </Button>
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
            <ListRow
              key={transaction.id}
              $clickable={canEdit}
              onClick={canEdit ? () => handleOpenEdit(transaction) : undefined}
              onKeyDown={canEdit ? (keyEvent) => keyEvent.key === "Enter" && handleOpenEdit(transaction) : undefined}
              tabIndex={canEdit ? 0 : undefined}
              aria-label={canEdit ? `Editar ${transaction.title}` : undefined}
            >
              <TypeIcon $tone={isEntry ? "success" : "error"} aria-hidden>
                {isEntry ? <ArrowDownwardRounded fontSize="small" /> : <ArrowUpwardRounded fontSize="small" />}
              </TypeIcon>
              <RowText>
                <Typography fontWeight={500} noWrap>
                  {transaction.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {getCategoryLabel("event", transaction.type, transaction.category) || (isEntry ? "Entrada" : "Saída")} ·{" "}
                  {formatDate(transaction.date)}
                </Typography>
              </RowText>
              <Amount $tone={isEntry ? "success" : "default"} $isPending={false}>
                {isEntry ? "+" : "−"} {formatCurrency(transaction.amount)}
              </Amount>
            </ListRow>
          );
        })}
      </ListCard>

      {transactions.length === 0 && (
        <Typography variant="body2" color="text.secondary" mt={1.5}>
          Lance aqui o que entrou ou saiu além das inscrições: doações, rifas, transporte, alimentação.
        </Typography>
      )}

      {canEdit && <TransactionDialog open={isFormOpen} transaction={editing} onClose={() => setIsFormOpen(false)} />}
    </section>
  );
};

export default CashboxSection;
