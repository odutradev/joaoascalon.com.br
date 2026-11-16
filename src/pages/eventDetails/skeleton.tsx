import { Skeleton, Box } from "@mui/material";

import { Columns, Container } from "./styles";

const EventDetailsSkeleton = () => (
  <Container aria-busy="true" aria-label="Carregando evento">
    <Skeleton variant="text" width={80} height={36} />
    <Skeleton variant="text" width={260} height={48} sx={{ mb: 3 }} />
    <Skeleton variant="rounded" height={96} sx={{ mb: 2 }} />
    <Box display="grid" gridTemplateColumns={{ xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }} gap={2} mb={3}>
      {Array.from({ length: 4 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={90} />
      ))}
    </Box>
    <Columns>
      <Box display="flex" flexDirection="column" gap={1}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={64} />
        ))}
      </Box>
      <Box display="flex" flexDirection="column" gap={1}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} variant="rounded" height={64} />
        ))}
      </Box>
    </Columns>
  </Container>
);

export default EventDetailsSkeleton;
