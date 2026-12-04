import { CardActionArea, LinearProgress, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

import { formatCurrency, formatDate } from "@utils/functions/format";
import { getEventStatus } from "@utils/functions/eventStatus";
import EventStatusChip from "@components/eventStatusChip";
import { Body, Card, Counts, Heading, ProgressLabels } from "./styles";

import type { EventCardProps } from "./types";

const EventCard = ({ record, summary }: EventCardProps) => {
  const navigate = useNavigate();
  const { title, date, goal, pricePerPerson } = record.data;
  const progress = Math.round(summary.goalProgress);
  const isGoalReached = goal > 0 && summary.raised >= goal;

  return (
    <Card>
      <CardActionArea onClick={() => navigate(`/events/${record.id}`)} sx={{ height: "100%" }}>
        <Body>
          <div>
            <Heading>
              <Typography fontWeight={600} noWrap>
                {title}
              </Typography>
              <EventStatusChip status={getEventStatus(record.data)} />
            </Heading>
            <Typography variant="body2" color="text.secondary">
              {formatDate(date)} · {formatCurrency(pricePerPerson)} por pessoa
            </Typography>
          </div>

          <div>
            <ProgressLabels>
              <Typography variant="h6" component="p">
                {formatCurrency(summary.raised)}
              </Typography>
              <Typography variant="body2" color={isGoalReached ? "success.main" : "text.secondary"}>
                {goal > 0 ? `${progress}% de ${formatCurrency(goal)}` : "sem meta"}
              </Typography>
            </ProgressLabels>
            <LinearProgress
              variant="determinate"
              value={Math.min(summary.goalProgress, 100)}
              color={isGoalReached ? "success" : "primary"}
              aria-label={`Meta ${progress}% atingida`}
            />
          </div>

          <Counts>
            <span>{summary.participantsCount} participantes</span>
            <span className="paid">{summary.paidCount} pagos</span>
            {summary.pendingCount > 0 && <span className="pending">{summary.pendingCount} pendentes</span>}
          </Counts>
        </Body>
      </CardActionArea>
    </Card>
  );
};

export default EventCard;
