import { Button } from "@mui/material";
import { Add, EventOutlined } from "@mui/icons-material";

import EventFormDialog from "@components/eventFormDialog";
import PageHeader from "@components/pageHeader";
import EmptyState from "@components/emptyState";
import EventCard from "@components/eventCard";
import Errors from "@components/errors";
import EventsSkeleton from "./skeleton";
import useEventsPage from "./hook";
import CardGrid from "@components/cardGrid";

const EventsPage = () => {
  const { events, isLoading, error, canEdit, isFormOpen, loadEvents, handleOpenForm, handleCloseForm, handleCreate } =
    useEventsPage();

  if (isLoading) return <EventsSkeleton />;
  if (error) return <Errors message={error} onRetry={loadEvents} />;

  return (
    <>
      <PageHeader
        title="Eventos"
        subtitle="Participantes, pagamentos e caixa de cada atividade"
        actions={
          canEdit && (
            <Button variant="contained" startIcon={<Add />} onClick={handleOpenForm}>
              Novo evento
            </Button>
          )
        }
      />

      {events.length === 0 ? (
        <EmptyState
          icon={EventOutlined}
          title="Nenhum evento criado"
          description="Crie um evento, puxe os participantes da lista geral e acompanhe quem já pagou."
          action={
            canEdit && (
              <Button variant="outlined" startIcon={<Add />} onClick={handleOpenForm}>
                Criar evento
              </Button>
            )
          }
        />
      ) : (
        <CardGrid>
          {events.map(({ record, summary }) => (
            <EventCard key={record.id} record={record} summary={summary} />
          ))}
        </CardGrid>
      )}

      {canEdit && <EventFormDialog open={isFormOpen} onClose={handleCloseForm} onSubmit={handleCreate} />}
    </>
  );
};

export default EventsPage;
