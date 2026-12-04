import { Alert, LinearProgress, Typography } from "@mui/material";

import StatsGrid from "@components/statsGrid";
import StatCard from "@components/statCard";
import { formatCurrency, formatDate } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import { GoalCard, GoalRow } from "./styles";

const SummarySection = () => {
  const { event, summary } = useEventDetailsPage();

  if (!event || !summary) return null;

  const { goal } = event.data;
  const progress = Math.round(summary.goalProgress);
  const isGoalReached = goal > 0 && summary.raised >= goal;
  const missing = Math.max(goal - summary.raised, 0);
  const { closure } = event.data;
  const closureText = closure && {
    cash: `${formatCurrency(closure.amount)} enviado ao caixa`,
    distribute: `${formatCurrency(closure.amount)} distribuído entre ${closure.recipientsCount ?? 0} participantes (${formatCurrency(closure.amountPerRecipient ?? 0)} cada)`,
    none: "sem saldo restante"
  }[closure.mode];
  const goalText = goal === 0 ? "Sem meta definida" : isGoalReached ? "Meta atingida" : `Faltam ${formatCurrency(missing)}`;

  return (
    <section aria-label="Resumo do evento">
      {closure && (
        <Alert severity="success" variant="outlined" sx={{ mb: 2 }}>
          Encerrado em {formatDate(closure.closedAt)} · {closureText}
        </Alert>
      )}
      <GoalCard>
        <Typography variant="body2" color="text.secondary">
          Arrecadado
        </Typography>
        <GoalRow>
          <Typography variant="h4" component="p">
            {formatCurrency(summary.raised)}
          </Typography>
          {goal > 0 && (
            <Typography color="text.secondary">
              de {formatCurrency(goal)} · <strong>{progress}%</strong>
            </Typography>
          )}
        </GoalRow>
        <LinearProgress
          variant="determinate"
          value={Math.min(summary.goalProgress, 100)}
          color={isGoalReached ? "success" : "primary"}
          aria-label={`Meta ${progress}% atingida`}
        />
        <Typography variant="body2" color={isGoalReached ? "success.main" : "text.secondary"} mt={1}>
          {goalText}
        </Typography>
      </GoalCard>

      <StatsGrid featured="first" gutterBottom>
        <StatCard
          label="Saldo do caixa"
          value={formatCurrency(summary.balance)}
          tone={summary.balance < 0 ? "error" : "default"}
          hint={summary.exits > 0 ? `${formatCurrency(summary.exits)} em saídas` : "Sem saídas"}
        />
        <StatCard
          label="A receber"
          value={formatCurrency(summary.pendingTotal)}
          tone={summary.pendingCount > 0 ? "warning" : "default"}
          hint={`${summary.pendingCount} pendente${summary.pendingCount === 1 ? "" : "s"}`}
        />
        <StatCard
          label="Pagos"
          value={`${summary.paidCount} de ${summary.participantsCount - summary.exemptCount}`}
          tone="success"
          hint={summary.exemptCount > 0 ? `${summary.exemptCount} isento${summary.exemptCount === 1 ? "" : "s"}` : "Nenhum isento"}
        />
      </StatsGrid>
    </section>
  );
};

export default SummarySection;
