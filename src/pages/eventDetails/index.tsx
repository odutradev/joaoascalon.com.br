import { useEffect, useState } from "react";
import { IconButton, Tab, Tabs, Tooltip } from "@mui/material";
import { EditOutlined } from "@mui/icons-material";
import { useParams } from "react-router-dom";

import EventFormDialog from "@components/eventFormDialog";
import ConfirmDialog from "@components/confirmDialog";
import PageHeader from "@components/pageHeader";
import Errors from "@components/errors";
import { formatCurrency, formatDate } from "@utils/functions/format";
import ParticipantsSection from "./sections/participants";
import CashboxSection from "./sections/cashbox";
import ActivitySection from "./sections/activity";
import SummarySection from "./sections/summary";
import EventStatusMenu from "./subcomponents/eventStatusMenu";
import CloseEventDialog from "./subcomponents/closeEventDialog";
import EventDetailsSkeleton from "./skeleton";
import useEventDetailsStore from "./hook/store";
import useEventDetailsPage from "./hook";
import { EventInfo, TabsBar } from "./styles";

import type { EventFormData } from "@utils/validations/event";

type DetailsTab = "participants" | "cashbox" | "activity";

const EventDetailsPage = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const { event, summary, isLoading, error, canEdit, canManage, loadEvent, handleUpdateInfo, handleDeleteEvent } = useEventDetailsPage();
  const reset = useEventDetailsStore((store) => store.reset);

  const [tab, setTab] = useState<DetailsTab>("participants");
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isCloseOpen, setIsCloseOpen] = useState(false);

  useEffect(() => {
    if (eventId) loadEvent(eventId);
    return () => reset();
  }, [eventId, loadEvent, reset]);

  if (error) return <Errors message={error} onRetry={() => eventId && loadEvent(eventId)} />;
  if (isLoading || !event || !summary) return <EventDetailsSkeleton />;

  const handleSubmitEdit = async (data: EventFormData) => {
    await handleUpdateInfo(data);
    setIsEditOpen(false);
  };

  const handleAskDelete = () => {
    setIsEditOpen(false);
    setIsDeleteOpen(true);
  };

  const info = [formatDate(event.data.date), `${formatCurrency(event.data.pricePerPerson)} por pessoa`, event.data.description]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <PageHeader
        title={event.data.title}
        backTo="/events"
        backLabel="Voltar para eventos"
        actions={
          <>
            <EventStatusMenu onCloseEvent={() => setIsCloseOpen(true)} />
            {canEdit && (
              <Tooltip title="Editar evento">
                <IconButton onClick={() => setIsEditOpen(true)} aria-label="Editar evento">
                  <EditOutlined />
                </IconButton>
              </Tooltip>
            )}
          </>
        }
      />

      <EventInfo>{info}</EventInfo>

      <SummarySection />

      <TabsBar>
        <Tabs value={tab} onChange={(_, value: DetailsTab) => setTab(value)} variant="fullWidth" aria-label="Seções do evento">
          <Tab value="participants" label={`Participantes · ${summary.participantsCount}`} id="tab-participants" aria-controls="panel-participants" />
          <Tab value="cashbox" label="Caixa" id="tab-cashbox" aria-controls="panel-cashbox" />
          <Tab value="activity" label="Ações" id="tab-activity" aria-controls="panel-activity" />
        </Tabs>
      </TabsBar>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "participants" && <ParticipantsSection />}
        {tab === "cashbox" && <CashboxSection />}
        {tab === "activity" && <ActivitySection />}
      </div>

      {canEdit && (
        <EventFormDialog
          open={isEditOpen}
          initialValues={event.data}
          onClose={() => setIsEditOpen(false)}
          onSubmit={handleSubmitEdit}
          onDelete={handleAskDelete}
        />
      )}

      {canManage && <CloseEventDialog open={isCloseOpen} onClose={() => setIsCloseOpen(false)} />}

      <ConfirmDialog
        open={isDeleteOpen}
        title="Excluir evento"
        message={`Excluir "${event.data.title}" com a lista de participantes e o caixa? Isso não pode ser desfeito.`}
        onConfirm={handleDeleteEvent}
        onClose={() => setIsDeleteOpen(false)}
      />
    </>
  );
};

export default EventDetailsPage;
