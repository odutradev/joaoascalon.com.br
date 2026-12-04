import { Skeleton } from "@mui/material";

import CardGrid from "@components/cardGrid";

const EventsSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando eventos">
    <Skeleton variant="text" width={160} height={48} />
    <Skeleton variant="text" width={280} sx={{ mb: 3 }} />
    <CardGrid>
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={168} />
      ))}
    </CardGrid>
  </div>
);

export default EventsSkeleton;
