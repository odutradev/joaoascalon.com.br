import { Button, Fab, IconButton, InputAdornment, TextField } from "@mui/material";
import { Add, ChevronLeft, ChevronRight, ReceiptLongOutlined, Search } from "@mui/icons-material";

import TransactionFormDialog from "@components/transactionFormDialog";
import { GroupLabel } from "@components/listCard/styles";
import TransactionRow from "@components/transactionRow";
import PageHeader from "@components/pageHeader";
import EmptyState from "@components/emptyState";
import ListCard from "@components/listCard";
import FilterGroup from "@components/filterGroup";
import StatsGrid from "@components/statsGrid";
import StatCard from "@components/statCard";
import Toolbar from "@components/toolbar";
import Errors from "@components/errors";
import { formatCurrency, formatMonth } from "@utils/functions/format";
import CashManagementSkeleton from "./skeleton";
import useCashManagementPage from "./hook";
import { MobileFab, MonthLabel, MonthSwitcher, NewButton } from "./styles";

import type { CashFilter } from "./hook/types";

const filterLabels: Record<CashFilter, string> = {
  all: "Todas",
  entry: "Entradas",
  exit: "Saídas",
  pending: "Pendentes"
};

const CashManagement = () => {
  const {
    isLoading,
    error,
    canEdit,
    month,
    summary,
    filter,
    counts,
    search,
    groups,
    isFormOpen,
    formType,
    editing,
    loadTransactions,
    handleChangeMonth,
    handleFilter,
    handleSearch,
    handleOpenCreate,
    handleOpenEdit,
    handleCloseForm,
    handleConfirm
  } = useCashManagementPage();

  if (isLoading) return <CashManagementSkeleton />;
  if (error) return <Errors message={error} onRetry={loadTransactions} />;

  const isEmptyMonth = counts.all === 0;

  return (
    <>
      <PageHeader
        title="Caixa"
        actions={
          <>
            <MonthSwitcher>
              <IconButton size="small" onClick={() => handleChangeMonth(-1)} aria-label="Mês anterior">
                <ChevronLeft />
              </IconButton>
              <MonthLabel aria-live="polite">{formatMonth(month)}</MonthLabel>
              <IconButton size="small" onClick={() => handleChangeMonth(1)} aria-label="Próximo mês">
                <ChevronRight />
              </IconButton>
            </MonthSwitcher>
            {canEdit && (
              <NewButton variant="contained" startIcon={<Add />} onClick={() => handleOpenCreate()}>
                Nova movimentação
              </NewButton>
            )}
          </>
        }
      />

      <StatsGrid columns={5} featured="first" gutterBottom>
        <StatCard
          label="Saldo atual"
          value={formatCurrency(summary.totalBalance)}
          tone={summary.totalBalance < 0 ? "error" : "default"}
          hint="Acumulado até hoje"
        />
        <StatCard label="Entradas" value={formatCurrency(summary.entries)} tone="success" />
        <StatCard label="Saídas" value={formatCurrency(summary.exits)} tone="error" />
        <StatCard label="Resultado do mês" value={formatCurrency(summary.balance)} tone={summary.balance < 0 ? "error" : "default"} />
        <StatCard
          label="Pendentes"
          value={String(summary.pendingCount)}
          tone={summary.pendingCount > 0 ? "warning" : "default"}
          hint={
            summary.pendingCount > 0
              ? `${formatCurrency(summary.pendingEntries)} a receber · ${formatCurrency(summary.pendingExits)} a pagar`
              : "Tudo em dia"
          }
        />
      </StatsGrid>

      <Toolbar>
        <FilterGroup
          value={filter}
          options={(Object.keys(filterLabels) as CashFilter[]).map((key) => ({ value: key, label: filterLabels[key], count: counts[key] }))}
          onChange={handleFilter}
          ariaLabel="Filtrar movimentações"
        />
        <TextField
          value={search}
          onChange={handleSearch}
          placeholder="Buscar"
          size="small"
          slotProps={{
            input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> },
            htmlInput: { "aria-label": "Buscar movimentações" }
          }}
        />
      </Toolbar>

      {groups.length === 0 ? (
        <EmptyState
          icon={ReceiptLongOutlined}
          title={isEmptyMonth ? "Nada lançado neste mês" : "Nenhuma movimentação encontrada"}
          description={isEmptyMonth ? "As entradas e saídas do mês aparecem aqui." : "Ajuste o filtro ou a busca."}
          action={
            isEmptyMonth &&
            canEdit && (
              <Button variant="outlined" startIcon={<Add />} onClick={() => handleOpenCreate()}>
                Lançar movimentação
              </Button>
            )
          }
        />
      ) : (
        <ListCard aria-label="Movimentações do mês">
          {groups.map((group) => [
            <GroupLabel key={`label-${group.key}`}>{group.label}</GroupLabel>,
            ...group.records.map((record) => (
              <TransactionRow
                key={record.id}
                record={record}
                onClick={canEdit ? handleOpenEdit : undefined}
                onConfirm={canEdit ? handleConfirm : undefined}
              />
            ))
          ])}
        </ListCard>
      )}

      {canEdit && (
        <>
          <MobileFab>
            <Fab color="primary" onClick={() => handleOpenCreate()} aria-label="Nova movimentação">
              <Add />
            </Fab>
          </MobileFab>
          <TransactionFormDialog
            open={isFormOpen}
            transaction={editing}
            defaultType={formType}
            defaultMonth={month}
            onClose={handleCloseForm}
            onSaved={loadTransactions}
          />
        </>
      )}
    </>
  );
};

export default CashManagement;
