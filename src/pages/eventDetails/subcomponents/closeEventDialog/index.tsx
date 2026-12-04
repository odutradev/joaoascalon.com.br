import { useEffect, useState } from "react";
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Radio, Typography } from "@mui/material";

import { formatCurrency } from "@utils/functions/format";
import { splitAmount } from "@utils/functions/eventStatus";
import useEventDetailsPage from "@pages/eventDetails/hook";
import { BalanceBox, Content, OptionCard, Options } from "./styles";

import type { CloseEventDialogProps } from "./types";
import type { EventClosureMode } from "@utils/types/models/event";

const CloseEventDialog = ({ open, onClose }: CloseEventDialogProps) => {
  const { summary, handleCloseEvent } = useEventDetailsPage();

  const [mode, setMode] = useState<EventClosureMode>("cash");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (open) setMode("cash");
  }, [open]);

  if (!summary) return null;

  const balance = Math.round(summary.balance * 100) / 100;
  const hasBalance = balance > 0;
  const perParticipant = splitAmount(balance, summary.paidCount);

  const options = [
    {
      value: "cash" as const,
      title: "Enviar para o caixa",
      description: `Entra ${formatCurrency(balance)} como entrada no Caixa do grupo.`,
      isDisabled: false
    },
    {
      value: "distribute" as const,
      title: "Distribuir entre os participantes",
      description:
        summary.paidCount > 0
          ? `${formatCurrency(perParticipant)} para cada um dos ${summary.paidCount} que pagaram.`
          : "Ninguém pagou ainda, então não há para quem distribuir.",
      isDisabled: summary.paidCount === 0
    }
  ];

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await handleCloseEvent(mode);
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Encerrar evento</DialogTitle>
      <DialogContent>
        <Content>
          <BalanceBox>
            <Typography variant="body2" color="text.secondary">
              Saldo restante
            </Typography>
            <Typography variant="h4" component="p" color={balance < 0 ? "error.main" : "text.primary"}>
              {formatCurrency(balance)}
            </Typography>
          </BalanceBox>

          {hasBalance ? (
            <Options role="radiogroup" aria-label="Destino do saldo">
              {options.map((option) => (
                <OptionCard key={option.value} $isSelected={mode === option.value} $isDisabled={option.isDisabled}>
                  <Radio
                    checked={mode === option.value}
                    onChange={() => setMode(option.value)}
                    disabled={option.isDisabled}
                    value={option.value}
                  />
                  <span>
                    <Typography fontWeight={600}>{option.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {option.description}
                    </Typography>
                  </span>
                </OptionCard>
              ))}
            </Options>
          ) : (
            <Typography color="text.secondary">
              {balance < 0
                ? "O evento fecha com saldo negativo. Ele será encerrado sem movimentar o caixa."
                : "Não há saldo restante. O evento será apenas encerrado."}
            </Typography>
          )}

          {summary.pendingCount > 0 && (
            <Alert severity="warning" variant="outlined">
              {summary.pendingCount === 1 ? "1 participante ainda está pendente." : `${summary.pendingCount} participantes ainda estão pendentes.`}
            </Alert>
          )}

          <Typography variant="body2" color="text.secondary">
            Depois de encerrado, o evento fica só para consulta.
          </Typography>
        </Content>
      </DialogContent>
      <DialogActions>
        <Button color="inherit" onClick={onClose} disabled={isSubmitting}>
          Cancelar
        </Button>
        <Button variant="contained" onClick={handleSubmit} disabled={isSubmitting}>
          Encerrar evento
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CloseEventDialog;
