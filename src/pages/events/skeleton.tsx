import { Skeleton } from "@mui/material";

import { EventGrid } from "./styles";

const EventsSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando eventos">
    <Skeleton variant="text" width={160} height={48} />
    <Skeleton variant="text" width={280} sx={{ mb: 3 }} />
    <EventGrid>
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={168} />
      ))}
    </EventGrid>
  </div>
);

export default EventsSkeleton;
