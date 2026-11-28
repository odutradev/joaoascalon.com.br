import { Box, Skeleton } from "@mui/material";

const EventDetailsSkeleton = () => (
  <div aria-busy="true" aria-label="Carregando evento">
    <Skeleton variant="text" width={80} />
    <Skeleton variant="text" width={260} height={48} />
    <Skeleton variant="text" width={220} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" height={132} sx={{ mb: 1.5 }} />
    <Box display="grid" gridTemplateColumns="repeat(3, 1fr)" gap={1.5} mb={3}>
      {Array.from({ length: 3 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={80} />
      ))}
    </Box>
    <Skeleton variant="rounded" height={320} />
  </div>
);

export default EventDetailsSkeleton;
