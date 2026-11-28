import { Button, Typography } from "@mui/material";
import { Add, ArrowForward, EventOutlined, ReceiptLongOutlined, Remove } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import TransactionFormDialog from "@components/transactionFormDialog";
import TransactionRow from "@components/transactionRow";
import SectionHeader from "@components/sectionHeader";
import EmptyState from "@components/emptyState";
import EventCard from "@components/eventCard";
import ListCard from "@components/listCard";
import StatCard from "@components/statCard";
import Errors from "@components/errors";
import { formatCurrency, formatMonth } from "@utils/functions/format";
import HomeSkeleton from "./skeleton";
import useHomePage from "./hook";
import { BalanceCard, EventsGrid, QuickActions, Section, StatsGrid } from "./styles";

const Home = () => {
  const navigate = useNavigate();
  const {
    isLoading,
    error,
    canEdit,
    currentMonth,
    summary,
    recentTransactions,
    latestEvents,
    isFormOpen,
    formType,
    editing,
    loadData,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleConfirm
  } = useHomePage();

  if (isLoading) return <HomeSkeleton />;
  if (error) return <Errors message={error} onRetry={loadData} />;

  const seeAll = (path: string) => (
    <Button size="small" endIcon={<ArrowForward />} onClick={() => navigate(path)}>
      Ver tudo
    </Button>
  );

  return (
    <>
      <BalanceCard>
        <Typography variant="body2" color="text.secondary">
          Saldo em caixa
        </Typography>
        <Typography variant="h3" component="p" fontWeight={700} letterSpacing="-0.03em" color={summary.totalBalance < 0 ? "error.main" : "text.primary"}>
          {formatCurrency(summary.totalBalance)}
        </Typography>
        {canEdit && (
          <QuickActions>
            <Button variant="contained" color="success" startIcon={<Add />} onClick={() => handleOpenCreate("entry")}>
              Entrada
            </Button>
            <Button variant="outlined" color="error" startIcon={<Remove />} onClick={() => handleOpenCreate("exit")}>
              Saída
            </Button>
          </QuickActions>
        )}
      </BalanceCard>

      <Section aria-labelledby="month-title">
        <SectionHeader id="month-title" title={formatMonth(currentMonth)} action={seeAll("/cash-management")} />
        <StatsGrid>
          <StatCard label="Entradas" value={formatCurrency(summary.entries)} tone="success" />
          <StatCard label="Saídas" value={formatCurrency(summary.exits)} tone="error" />
          <StatCard
            label="Pendentes"
            value={String(summary.pendingCount)}
            tone={summary.pendingCount > 0 ? "warning" : "default"}
            hint={summary.pendingCount > 0 ? `${formatCurrency(summary.pendingEntries)} a receber` : "Tudo em dia"}
          />
        </StatsGrid>
      </Section>

      <Section aria-labelledby="recent-title">
        <SectionHeader id="recent-title" title="Últimas movimentações" action={recentTransactions.length > 0 && seeAll("/cash-management")} />
        {recentTransactions.length === 0 ? (
          <EmptyState icon={ReceiptLongOutlined} title="Nenhuma movimentação ainda" description="Lance a primeira entrada do caixa." />
        ) : (
          <ListCard>
            {recentTransactions.map((record) => (
              <TransactionRow
                key={record.id}
                record={record}
                showDate
                onClick={canEdit ? handleOpenEdit : undefined}
                onConfirm={canEdit ? handleConfirm : undefined}
              />
            ))}
          </ListCard>
        )}
      </Section>

      <Section aria-labelledby="events-title">
        <SectionHeader id="events-title" title="Eventos" action={latestEvents.length > 0 && seeAll("/events")} />
        {latestEvents.length === 0 ? (
          <EmptyState
            icon={EventOutlined}
            title="Nenhum evento"
            description="Crie um evento para controlar participantes e pagamentos."
            action={canEdit && <Button variant="outlined" onClick={() => navigate("/events")}>Ir para eventos</Button>}
          />
        ) : (
          <EventsGrid>
            {latestEvents.map(({ record, summary: eventSummary }) => (
              <EventCard key={record.id} record={record} summary={eventSummary} />
            ))}
          </EventsGrid>
        )}
      </Section>

      {canEdit && (
        <TransactionFormDialog
          open={isFormOpen}
          transaction={editing}
          defaultType={formType}
          onClose={handleCloseForm}
          onSaved={loadData}
        />
      )}
    </>
  );
};

export default Home;
