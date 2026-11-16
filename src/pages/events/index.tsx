import { Button, CardActionArea, Chip, LinearProgress, Typography, Box } from "@mui/material";
import { Add, EventNote, Groups } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

import EventFormDialog from "@components/eventFormDialog";
import PageHeader from "@components/pageHeader";
import EmptyState from "@components/emptyState";
import Errors from "@components/errors";
import { formatCurrency, formatDate } from "@utils/functions/format";
import EventsSkeleton from "./skeleton";
import useEventsPage from "./hook";
import { CardBody, Container, CountRow, EventCard, EventGrid } from "./styles";

const EventsPage = () => {
  const navigate = useNavigate();
  const {
    events,
    isLoading,
    error,
    canEdit,
    isFormOpen,
    handleOpenForm,
    handleCloseForm,
    handleCreate,
    handleOpenEvent
  } = useEventsPage();

  if (isLoading && events.length === 0) return <EventsSkeleton />;
  if (error) return <Errors title="Erro" message={error} />;

  return (
    <Container>
      <PageHeader
        title="Eventos"
        subtitle="Caixa de cada atividade: participantes, pagamentos e meta"
        actions={
          <>
            <Button variant="outlined" startIcon={<Groups />} onClick={() => navigate("/members")}>
              Participantes
            </Button>
            {canEdit && (
              <Button variant="contained" startIcon={<Add />} onClick={handleOpenForm}>
                Novo evento
              </Button>
            )}
          </>
        }
      />

      {events.length === 0 ? (
        <EmptyState icon={EventNote} title="Nenhum evento criado" description="Crie um evento para controlar o caixa dele" />
      ) : (
        <EventGrid>
          {events.map(({ record, summary }) => (
            <EventCard key={record._id} elevation={0}>
              <CardActionArea onClick={() => handleOpenEvent(record._id)} sx={{ height: "100%" }}>
                <CardBody>
                  <Box>
                    <Typography variant="h6" component="h2" fontWeight={600} noWrap>
                      {record.data.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(record.data.date)} · {formatCurrency(record.data.pricePerPerson)} por pessoa
                    </Typography>
                  </Box>

                  <Box>
                    <Box display="flex" justifyContent="space-between" mb={0.5}>
                      <Typography variant="body2">{formatCurrency(summary.raised)}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        meta {formatCurrency(record.data.goal)}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(summary.goalProgress, 100)}
                      color={summary.goalProgress >= 100 ? "success" : "primary"}
                      aria-label={`Meta ${Math.round(summary.goalProgress)}% atingida`}
                    />
                  </Box>

                  <CountRow>
                    <Chip size="small" label={`${summary.participantsCount} participantes`} />
                    <Chip size="small" color="success" variant="outlined" label={`${summary.paidCount} pagos`} />
                    <Chip size="small" color="warning" variant="outlined" label={`${summary.pendingCount} pendentes`} />
                    <Chip size="small" color="info" variant="outlined" label={`${summary.exemptCount} isentos`} />
                  </CountRow>
                </CardBody>
              </CardActionArea>
            </EventCard>
          ))}
        </EventGrid>
      )}

      {canEdit && <EventFormDialog open={isFormOpen} onClose={handleCloseForm} onSubmit={handleCreate} />}
    </Container>
  );
};

export default EventsPage;
