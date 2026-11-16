import { LinearProgress, Typography, Box } from "@mui/material";
import { AccountBalanceWallet, Flag, Schedule, TrendingDown, TrendingUp } from "@mui/icons-material";

import StatsCard from "@components/startsCard";
import { formatCurrency } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import { GoalCard, StatsGrid } from "./styles";

const SummarySection = () => {
  const { event, summary } = useEventDetailsPage();

  if (!event || !summary) return null;

  const missing = Math.max(event.data.goal - summary.raised, 0);
  const isGoalReached = event.data.goal > 0 && summary.raised >= event.data.goal;

  return (
    <Box component="section" aria-label="Resumo do caixa" mb={3}>
      <GoalCard elevation={0}>
        <Box display="flex" alignItems="center" justifyContent="space-between" gap={1} mb={1}>
          <Box display="flex" alignItems="center" gap={1}>
            <Flag color={isGoalReached ? "success" : "primary"} />
            <Typography fontWeight={600}>Meta de arrecadação</Typography>
          </Box>
          <Typography fontWeight={700}>{Math.round(summary.goalProgress)}%</Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={Math.min(summary.goalProgress, 100)}
          color={isGoalReached ? "success" : "primary"}
          sx={{ height: 10, borderRadius: 5 }}
          aria-label={`Meta ${Math.round(summary.goalProgress)}% atingida`}
        />
        <Box display="flex" flexWrap="wrap" justifyContent="space-between" gap={1} mt={1}>
          <Typography variant="body2" color="text.secondary">
            {formatCurrency(summary.raised)} de {formatCurrency(event.data.goal)}
          </Typography>
          <Typography variant="body2" color={isGoalReached ? "success.main" : "text.secondary"}>
            {event.data.goal === 0 ? "Sem meta definida" : isGoalReached ? "Meta atingida!" : `Faltam ${formatCurrency(missing)}`}
          </Typography>
        </Box>
      </GoalCard>

      <StatsGrid>
        <StatsCard
          title="Arrecadado"
          value={formatCurrency(summary.raised)}
          valueColor="success.main"
          icon={TrendingUp}
          iconColor="success"
        />
        <StatsCard
          title="Saídas"
          value={formatCurrency(summary.exits)}
          valueColor="error.main"
          icon={TrendingDown}
          iconColor="error"
        />
        <StatsCard
          title="Saldo do caixa"
          value={formatCurrency(summary.balance)}
          valueColor={summary.balance >= 0 ? "primary.main" : "error.main"}
          icon={AccountBalanceWallet}
          iconColor={summary.balance >= 0 ? "primary" : "error"}
        />
        <StatsCard
          title={`A receber (${summary.pendingCount})`}
          value={formatCurrency(summary.pendingTotal)}
          valueColor="warning.main"
          icon={Schedule}
          iconColor="warning"
        />
      </StatsGrid>
    </Box>
  );
};

export default SummarySection;
