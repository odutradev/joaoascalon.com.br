import { Chip, IconButton, Tooltip, Typography } from "@mui/material";
import { ArrowDownwardRounded, ArrowUpwardRounded, CheckRounded } from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import { formatCurrency, formatDayLabel } from "@utils/functions/format";
import useCategories from "@hooks/useCategories";
import { Amount, TypeIcon } from "./styles";

import type { MouseEvent } from "react";
import type { TransactionRowProps } from "./types";

const TransactionRow = ({ record, showDate = false, onClick, onConfirm }: TransactionRowProps) => {
  const { type, title, amount, category, completed, createdAt } = record.data;
  const { getCategoryLabel } = useCategories();
  const isEntry = type === "entry";
  const details = [getCategoryLabel("cash", type, category), showDate && formatDayLabel(createdAt)].filter(Boolean).join(" · ");

  const handleConfirm = (event: MouseEvent) => {
    event.stopPropagation();
    onConfirm?.(record);
  };

  return (
    <ListRow
      $clickable={!!onClick}
      onClick={onClick ? () => onClick(record) : undefined}
      onKeyDown={onClick ? (event) => event.key === "Enter" && onClick(record) : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? `Editar ${title}` : undefined}
    >
      <TypeIcon $tone={isEntry ? "success" : "error"} aria-hidden>
        {isEntry ? <ArrowDownwardRounded fontSize="small" /> : <ArrowUpwardRounded fontSize="small" />}
      </TypeIcon>
      <RowText>
        <Typography fontWeight={500} noWrap>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {details}
        </Typography>
      </RowText>
      {!completed && <Chip size="small" color="warning" variant="outlined" label={isEntry ? "A receber" : "A pagar"} />}
      <Amount $tone={isEntry ? "success" : "default"} $isPending={!completed}>
        {isEntry ? "+" : "−"} {formatCurrency(amount)}
      </Amount>
      {!completed && onConfirm && (
        <Tooltip title={isEntry ? "Marcar como recebido" : "Marcar como pago"}>
          <IconButton size="small" color="success" onClick={handleConfirm} aria-label={`Confirmar ${title}`}>
            <CheckRounded fontSize="small" />
          </IconButton>
        </Tooltip>
      )}
    </ListRow>
  );
};

export default TransactionRow;
