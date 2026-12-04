import { Button } from "@mui/material";
import { Add, ArrowForward, EventOutlined, ReceiptLongOutlined, Remove } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import TransactionFormDialog from "@components/transactionFormDialog";
import TransactionRow from "@components/transactionRow";
import SectionHeader from "@components/sectionHeader";
import EmptyState from "@components/emptyState";
import EventCard from "@components/eventCard";
import ListCard from "@components/listCard";
import PageSection from "@components/pageSection";
import StatsGrid from "@components/statsGrid";
import CardGrid from "@components/cardGrid";
import StatCard from "@components/statCard";
import Errors from "@components/errors";
import { formatCurrency, formatMonth } from "@utils/functions/format";
import HomeSkeleton from "./skeleton";
import useHomePage from "./hook";
import { QuickActions } from "./styles";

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
      <PageSection aria-labelledby="month-title">
        <SectionHeader id="month-title" title={formatMonth(currentMonth)} action={seeAll("/cash-management")} />
        <StatsGrid columns={4} featured="first">
          <StatCard
            label="Saldo atual"
            value={formatCurrency(summary.totalBalance)}
            tone={summary.totalBalance < 0 ? "error" : "default"}
            hint="Acumulado até hoje"
          />
          <StatCard label="Entradas" value={formatCurrency(summary.entries)} tone="success" />
          <StatCard label="Saídas" value={formatCurrency(summary.exits)} tone="error" />
          <StatCard
            label="Pendentes"
            value={String(summary.pendingCount)}
            tone={summary.pendingCount > 0 ? "warning" : "default"}
            hint={summary.pendingCount > 0 ? `${formatCurrency(summary.pendingEntries)} a receber` : "Tudo em dia"}
          />
        </StatsGrid>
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
      </PageSection>

      <PageSection aria-labelledby="recent-title">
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
      </PageSection>

      <PageSection aria-labelledby="events-title">
        <SectionHeader id="events-title" title="Eventos" action={latestEvents.length > 0 && seeAll("/events")} />
        {latestEvents.length === 0 ? (
          <EmptyState
            icon={EventOutlined}
            title="Nenhum evento"
            description="Crie um evento para controlar participantes e pagamentos."
            action={canEdit && <Button variant="outlined" onClick={() => navigate("/events")}>Ir para eventos</Button>}
          />
        ) : (
          <CardGrid>
            {latestEvents.map(({ record, summary: eventSummary }) => (
              <EventCard key={record.id} record={record} summary={eventSummary} />
            ))}
          </CardGrid>
        )}
      </PageSection>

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
