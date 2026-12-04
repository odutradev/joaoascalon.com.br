import { Skeleton } from "@mui/material";

import StatsGrid from "@components/statsGrid";

const EventDetailsSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando evento">
    <Skeleton variant="text" width={80} />
    <Skeleton variant="text" width={260} height={48} />
    <Skeleton variant="text" width={220} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" height={132} sx={{ mb: 1.5 }} />
    <StatsGrid featured="first" gutterBottom>
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={80} />
      ))}
    </StatsGrid>
    <Skeleton variant="rounded" height={320} />
  </div>
);

export default EventDetailsSkeleton;
