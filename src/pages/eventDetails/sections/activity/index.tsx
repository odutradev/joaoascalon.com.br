import { Typography } from "@mui/material";
import {
  AddCircleOutline,
  EditOutlined,
  FlagOutlined,
  GroupsOutlined,
  LockOpenOutlined,
  LockOutlined,
  PaidOutlined,
  ReceiptLongOutlined
} from "@mui/icons-material";

import { ListRow, RowText } from "@components/listCard/styles";
import ListCard from "@components/listCard";
import { formatDateTime } from "@utils/functions/format";
import useEventDetailsPage from "@pages/eventDetails/hook";
import { ActivityIcon } from "./styles";

import type { SvgIconComponent } from "@mui/icons-material";
import type { EventActivityType } from "@utils/types/models/event";

type ActivityIconType = EventActivityType | "created";

const activityIcons: Record<ActivityIconType, SvgIconComponent> = {
  created: AddCircleOutline,
  info: EditOutlined,
  status: FlagOutlined,
  closed: LockOutlined,
  reopened: LockOpenOutlined,
  participants: GroupsOutlined,
  payment: PaidOutlined,
  cashbox: ReceiptLongOutlined
};

const ActivitySection = () => {
  const { event } = useEventDetailsPage();

  if (!event) return null;

  const activities = [
    ...[...(event.data.history ?? [])].sort((a, b) => b.at.localeCompare(a.at)),
    { id: "created", type: "created" as const, description: "Evento criado", at: event.createdAt }
  ];

  return (
    <section aria-label="Ações do evento">
      <ListCard>
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          return (
            <ListRow key={activity.id}>
              <ActivityIcon $type={activity.type} aria-hidden>
                <Icon fontSize="small" />
              </ActivityIcon>
              <RowText>
                <Typography fontWeight={500}>{activity.description}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatDateTime(activity.at)}
                </Typography>
              </RowText>
            </ListRow>
          );
        })}
      </ListCard>
    </section>
  );
};

export default ActivitySection;
