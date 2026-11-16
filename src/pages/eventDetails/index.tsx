import { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import { useParams } from "react-router-dom";

import EventFormDialog from "@components/eventFormDialog";
import ConfirmDialog from "@components/confirmDialog";
import PageHeader from "@components/pageHeader";
import Errors from "@components/errors";
import { formatCurrency, formatDate } from "@utils/functions/format";
import ParticipantsSection from "./sections/participants";
import CashboxSection from "./sections/cashbox";
import SummarySection from "./sections/summary";
import EventDetailsSkeleton from "./skeleton";
import useEventDetailsStore from "./hook/store";
import useEventDetailsPage from "./hook";
import { Columns, Container } from "./styles";

const EventDetailsPage = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { event, isLoading, error, canEdit, loadEvent, handleUpdateInfo, handleDeleteEvent } = useEventDetailsPage();
  const reset = useEventDetailsStore((store) => store.reset);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  useEffect(() => {
    if (eventId) loadEvent(eventId);
    return () => reset();
  }, [eventId, loadEvent, reset]);

  if (error) return <Errors title="Erro" message={error} />;
  if (isLoading && !event) return <EventDetailsSkeleton />;
  if (!event) return <Errors title="404" message="Evento não encontrado" />;

  const handleSubmitEdit = async (data: Parameters<typeof handleUpdateInfo>[0]) => {
    await handleUpdateInfo(data);
    setIsEditOpen(false);
  };

  const subtitle = [
    formatDate(event.data.date),
    `${formatCurrency(event.data.pricePerPerson)} por pessoa`,
    event.data.description
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Container>
      <PageHeader
        title={event.data.title}
        subtitle={subtitle}
        backTo="/events"
        actions={
          canEdit && (
            <>
              <Button variant="outlined" startIcon={<Edit />} onClick={() => setIsEditOpen(true)}>
                Editar
              </Button>
              <Button variant="outlined" color="error" startIcon={<Delete />} onClick={() => setIsDeleteOpen(true)}>
                Excluir
              </Button>
            </>
          )
        }
      />

      <SummarySection />

      <Columns>
        <ParticipantsSection />
        <CashboxSection />
      </Columns>

      {canEdit && (
        <EventFormDialog
          open={isEditOpen}
          initialValues={event.data}
          onClose={() => setIsEditOpen(false)}
          onSubmit={handleSubmitEdit}
        />
      )}

      <ConfirmDialog
        open={isDeleteOpen}
        title="Excluir evento"
        message={`Excluir "${event.data.title}" com a lista de participantes e o caixa? Isso não pode ser desfeito.`}
        onConfirm={handleDeleteEvent}
        onClose={() => setIsDeleteOpen(false)}
      />
    </Container>
  );
};

export default EventDetailsPage;
