import { Skeleton } from "@mui/material";

import { Container, EventGrid } from "./styles";

const EventsSkeleton = () => (
  <Container aria-busy="true" aria-label="Carregando eventos">
    <Skeleton variant="text" width={80} height={36} />
    <Skeleton variant="text" width={200} height={48} sx={{ mb: 3 }} />
    <EventGrid>
      {Array.from({ length: 6 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={190} />
      ))}
    </EventGrid>
  </Container>
);

export default EventsSkeleton;
